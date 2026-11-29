"""CivicVoice API (optional). The website works without it; it adds AI + pandas analytics."""
import os
from typing import Optional

import httpx
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from classifier import classify

SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.getenv("SUPABASE_KEY", "")  # the same publishable/anon key as the website

app = FastAPI(title="CivicVoice API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


class ClassifyIn(BaseModel):
    title: str
    description: Optional[str] = ""


@app.get("/")
def root():
    return {"service": "CivicVoice API", "status": "ok"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/api/classify")
def classify_endpoint(body: ClassifyIn):
    return classify(body.title, body.description or "")


def load_df():
    if not SUPABASE_URL or not SUPABASE_KEY:
        raise HTTPException(503, "Set SUPABASE_URL and SUPABASE_KEY on the server")
    r = httpx.get(
        f"{SUPABASE_URL}/rest/v1/complaints",
        params={"select": "id,category,priority,status,ward,lat,lng,created_at,updated_at,resolved_at", "limit": "5000"},
        headers={"apikey": SUPABASE_KEY, "Authorization": f"Bearer {SUPABASE_KEY}"},
        timeout=20,
    )
    if r.status_code != 200:
        raise HTTPException(502, f"Supabase error: {r.text[:200]}")
    return pd.DataFrame(r.json())


@app.get("/api/analytics")
def analytics():
    df = load_df()
    if df.empty:
        return {"total": 0, "by_status": {}, "by_category": {}, "avg_resolution_days": None, "hotspots": []}
    df["created_at"] = pd.to_datetime(df["created_at"], utc=True, errors="coerce")
    end = pd.to_datetime(df["resolved_at"].fillna(df["updated_at"]), utc=True, errors="coerce")
    solved = df["status"] == "Solved"
    avg = None
    if solved.any():
        avg = round(float(((end[solved] - df.loc[solved, "created_at"]).dt.total_seconds() / 86400).mean()), 1)
    geo = df.dropna(subset=["lat", "lng"]).copy()
    hotspots = []
    if not geo.empty:
        geo["glat"] = (geo["lat"] * 200).round() / 200
        geo["glng"] = (geo["lng"] * 200).round() / 200
        g = geo.groupby(["glat", "glng"]).agg(count=("id", "size"), category=("category", lambda s: s.mode().iat[0])).reset_index()
        g = g[g["count"] >= 2].sort_values("count", ascending=False).head(15)
        hotspots = [{"lat": float(r.glat), "lng": float(r.glng), "count": int(r["count"]), "category": r.category} for _, r in g.iterrows()]
    return {
        "total": int(len(df)),
        "by_status": df["status"].value_counts().to_dict(),
        "by_category": df["category"].value_counts().to_dict(),
        "avg_resolution_days": avg,
        "hotspots": hotspots,
    }
