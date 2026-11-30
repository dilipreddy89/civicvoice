// i18n.js: English + Kannada text. t('key') returns the text for the current language.
(function () {
  'use strict';
  var D = {
    en: {
      tagline: 'Digital suggestion box for local governance', home: 'Home', dashboard: 'Dashboard', overview: 'Overview',
      myReports: 'My Reports', liveMap: 'Live Map', ideas: 'Community Ideas', rewards: 'Rewards', officerDesk: 'Officer Desk', analytics: 'Analytics', adminPanel: 'Admin Panel',
      login: 'Log In', signup: 'Sign Up', logout: 'Log Out', search: 'Search…', email: 'Email', password: 'Password', fullName: 'Full name',
      role: 'Role', role_citizen: 'Citizen', role_officer: 'Officer', role_admin: 'Admin',
      pending: 'Pending', inProgress: 'In Progress', solved: 'Solved', reported: 'Reported', completed: 'Completed', total: 'Total',
      high: 'High', medium: 'Medium', low: 'Low', title: 'Title', description: 'Description', category: 'Category', priority: 'Priority', status: 'Status', date: 'Date', kind: 'Type',
      complaint: 'Complaint', suggestion: 'Suggestion', ward: 'Ward / Area', location: 'Location', images: 'Images', optional: 'optional',
      reportIssue: 'Report an Issue', newReport: 'New Report', cancel: 'Cancel', submitBtn: 'Submit', autoAI: 'Auto (AI)', aiSuggest: 'AI suggestion',
      titlePh: 'Brief description of the issue', descPh: 'Provide more details about the issue…', pickLocation: 'Tap the map to pin the location',
      useMyLocation: 'Use my location', noGeo: 'Could not get your location. Tap the map instead.', pinRequired: 'Please tap the map to pin the location.',
      thanks: 'Submitted! You can track it in My Reports.', thanksRating: 'Thanks for your feedback!', saved: 'Saved', confirmDelete: 'Delete this complaint?',
      justNow: 'just now', minAgo: 'min ago', hrAgo: 'hr ago', dayAgo: 'days ago', days: 'days',
      heroChip: 'Civic Intelligence & Accountability Platform', heroTitle: 'Your city. Your voice.', heroSub: 'Report civic problems, share ideas and track every fix across Bengaluru.',
      getStarted: 'Report an Issue', viewMap: 'View Live Map', reportsSubmitted: 'Reports Submitted', issuesSolved: 'Issues Solved', openNow: 'Open Now', avgRes: 'Avg resolution',
      pillarsTitle: 'Our Core Pillars', pillarsSub: 'Every feature of this platform strengthens these four principles.',
      p1: 'Transparency', p1d: 'Every complaint and its status is visible on the live map.', p2: 'Accountability', p2d: 'Officers are assigned and every fix is tracked to closure.',
      p3: 'Participation', p3d: 'Citizens report problems and share ideas in Kannada or English.', p4: 'Data-Driven', p4d: 'AI and analytics reveal repeated problem areas.',
      howTitle: 'How it works', step1: 'Report', step1d: 'Describe the issue, add a photo and pin it on the map.', step2: 'AI sorts it', step2d: 'Category and priority are detected automatically.', step3: 'Track the fix', step3d: 'Officers update the status and you see it live.',
      footer: 'Built for better local governance',
      af1: 'AI sorts every complaint', af2: 'Map shows repeated problem areas', af3: 'Track status in Kannada or English', createAccount: 'Create your account', welcomeBack: 'Welcome back',
      haveAcc: 'Already have an account?', noAcc: 'New here?', checkEmail: 'Account created. If email confirmation is on, open the link we emailed you, then log in here.',
      wrongLogin: 'Wrong email or password.', notConfirmed: 'Please confirm your email first (check your inbox), then log in.', alreadyReg: 'This email is already registered. Please log in.',
      linkExpired: 'That email link expired. Your account may already be confirmed, so try logging in.',
      goodMorning: 'Good morning', goodAfternoon: 'Good afternoon', goodEvening: 'Good evening', heroTag: 'Community hero in the making!',
      issuesReported: 'Issues Reported', dayStreak: 'Day Streak', badges: 'Badges', points: 'points', qaReport: 'Help improve your city', earnPoints: 'Earn rewards', qaMap: 'Track issues nearby', live: 'Live',
      last7: 'Last 7 days', serviceLevel: 'Service Level', target: 'Target', feedbackRating: 'Feedback Rating', allTime: 'All time', of5: 'of 5',
      totalComplaints: 'Total Complaints', recent: 'Recent Complaints', viewAll: 'View all', byCategory: 'Complaints in Category', noData: 'No data yet.',
      manageTrack: 'Manage and track your reported issues', totalReports: 'Total Reports', yourReports: 'Your Reports', allYouReported: 'All issues you have reported',
      noReports: 'You have not reported anything yet.', progress: 'Progress', viewDetails: 'View Details', reportStats: 'Report Statistics', activity: 'Your reporting activity overview',
      thisMonth: 'This month', lastMonth: 'Last month', reports: 'reports', avgResTime: 'Average resolution time', officerNote: 'Officer note', yourRating: 'Your rating', rateThis: 'Rate how this was handled',
      communityIssues: 'Community Issues', allCategories: 'All Categories', allStatus: 'All Status', issuesFound: 'issues found', hotspots: 'Hotspots', repeatedReports: 'repeated reports',
      all: 'All', categories: 'Categories', view: 'View', top: 'Top', newest: 'New', shareIdea: 'Share an idea', noIdeas: 'No ideas here yet. Be the first to share one!',
      yourLevel: 'Your level', ptsToNext: 'points to', maxLevel: 'Top level reached!', unlocked: 'Unlocked', locked: 'Locked',
      badgeFirst: 'First Report', badgeFirstD: 'Submit your first report', badgeWatch: 'Neighbourhood Watch', badgeWatchD: 'Submit 5 reports', badgeHero: 'Community Hero', badgeHeroD: 'Submit 10 reports',
      badgeSolver: 'Problem Solved', badgeSolverD: 'Get one of your issues solved', badgeIdea: 'Idea Starter', badgeIdeaD: 'Share a suggestion', badgeVoter: 'Active Voter', badgeVoterD: 'Support 5 issues or ideas',
      rw1: 'Certificate of appreciation', rw2: 'Featured citizen of the month', rw3: 'Meet your ward officer',
      complaintsDash: 'Complaints Dashboard', realtime: 'Real-time overview of all complaints', complaintLocations: 'Complaint Locations', openComplaints: 'Open Complaints', overdue: 'Overdue Complaints',
      complaintsToday: 'Complaints Today', byDept: 'Complaints by Department', trend7: 'Complaints Trend (Last 7 Days)', worklist: 'Work list (highest priority first)', updateStatus: 'Update status', save: 'Save', allDone: 'Nothing pending. Great work!',
      analyticsSub: 'Charts and reports from live data', downloadCsv: 'Download CSV', highOpen: 'High priority open', byStatus: 'By status', byWard: 'By ward', noHotspots: 'No repeated problem areas yet.', pythonOn: 'Python backend connected',
      users: 'Users', allComplaints: 'All complaints', loadFail: 'Could not load data:', runSchema: 'Make sure you ran supabase/schema.sql in the Supabase SQL Editor, then refresh.',
      cat_Sanitation: 'Sanitation', cat_WaterSupply: 'Water Supply', cat_Drainage: 'Drainage', cat_Electricity: 'Electricity', cat_HealthHospitals: 'Health & Hospitals', cat_EducationSchools: 'Education & Schools', cat_GovernmentServices: 'Government Services', cat_ParksPublicSpaces: 'Parks & Public Spaces', cat_PublicSafety: 'Public Safety', cat_Other: 'Other'
    },
    kn: {
      tagline: 'ಸ್ಥಳೀಯ ಆಡಳಿತಕ್ಕಾಗಿ ಡಿಜಿಟಲ್ ಸಲಹಾ ಪೆಟ್ಟಿಗೆ', home: 'ಮುಖಪುಟ', dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', overview: 'ಅವಲೋಕನ',
      myReports: 'ನನ್ನ ವರದಿಗಳು', liveMap: 'ಲೈವ್ ನಕ್ಷೆ', ideas: 'ಸಮುದಾಯ ಸಲಹೆಗಳು', rewards: 'ಬಹುಮಾನಗಳು', officerDesk: 'ಅಧಿಕಾರಿ ಮೇಜು', analytics: 'ವಿಶ್ಲೇಷಣೆ', adminPanel: 'ಆಡಳಿತ ಫಲಕ',
      login: 'ಲಾಗಿನ್', signup: 'ನೋಂದಣಿ', logout: 'ಲಾಗ್ ಔಟ್', search: 'ಹುಡುಕಿ…', email: 'ಇಮೇಲ್', password: 'ಪಾಸ್‌ವರ್ಡ್', fullName: 'ಪೂರ್ಣ ಹೆಸರು',
      role: 'ಪಾತ್ರ', role_citizen: 'ನಾಗರಿಕ', role_officer: 'ಅಧಿಕಾರಿ', role_admin: 'ನಿರ್ವಾಹಕ',
      pending: 'ಬಾಕಿ', inProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ', solved: 'ಪರಿಹರಿಸಲಾಗಿದೆ', reported: 'ವರದಿಯಾಗಿದೆ', completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ', total: 'ಒಟ್ಟು',
      high: 'ಹೆಚ್ಚು', medium: 'ಮಧ್ಯಮ', low: 'ಕಡಿಮೆ', title: 'ಶೀರ್ಷಿಕೆ', description: 'ವಿವರಣೆ', category: 'ವರ್ಗ', priority: 'ಆದ್ಯತೆ', status: 'ಸ್ಥಿತಿ', date: 'ದಿನಾಂಕ', kind: 'ಪ್ರಕಾರ',
      complaint: 'ದೂರು', suggestion: 'ಸಲಹೆ', ward: 'ವಾರ್ಡ್ / ಪ್ರದೇಶ', location: 'ಸ್ಥಳ', images: 'ಚಿತ್ರಗಳು', optional: 'ಐಚ್ಛಿಕ',
      reportIssue: 'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ', newReport: 'ಹೊಸ ವರದಿ', cancel: 'ರದ್ದು', submitBtn: 'ಸಲ್ಲಿಸಿ', autoAI: 'ಸ್ವಯಂ (AI)', aiSuggest: 'AI ಸಲಹೆ',
      titlePh: 'ಸಮಸ್ಯೆಯ ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ', descPh: 'ಸಮಸ್ಯೆಯ ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ವಿವರ ನೀಡಿ…', pickLocation: 'ಸ್ಥಳ ಗುರುತಿಸಲು ನಕ್ಷೆಯನ್ನು ಒತ್ತಿ',
      useMyLocation: 'ನನ್ನ ಸ್ಥಳ ಬಳಸಿ', noGeo: 'ನಿಮ್ಮ ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ನಕ್ಷೆಯನ್ನು ಒತ್ತಿ.', pinRequired: 'ದಯವಿಟ್ಟು ನಕ್ಷೆಯಲ್ಲಿ ಸ್ಥಳ ಗುರುತಿಸಿ.',
      thanks: 'ಸಲ್ಲಿಸಲಾಗಿದೆ! ನನ್ನ ವರದಿಗಳಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.', thanksRating: 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!', saved: 'ಉಳಿಸಲಾಗಿದೆ', confirmDelete: 'ಈ ದೂರನ್ನು ಅಳಿಸಬೇಕೇ?',
      justNow: 'ಈಗಷ್ಟೇ', minAgo: 'ನಿಮಿಷ ಹಿಂದೆ', hrAgo: 'ಗಂಟೆ ಹಿಂದೆ', dayAgo: 'ದಿನ ಹಿಂದೆ', days: 'ದಿನಗಳು',
      heroChip: 'ನಾಗರಿಕ ಬುದ್ಧಿಮತ್ತೆ ಮತ್ತು ಹೊಣೆಗಾರಿಕೆ ವೇದಿಕೆ', heroTitle: 'ನಿಮ್ಮ ನಗರ. ನಿಮ್ಮ ಧ್ವನಿ.', heroSub: 'ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಿ, ಸಲಹೆ ನೀಡಿ ಮತ್ತು ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ಪರಿಹಾರವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.',
      getStarted: 'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ', viewMap: 'ಲೈವ್ ನಕ್ಷೆ ನೋಡಿ', reportsSubmitted: 'ಸಲ್ಲಿಸಿದ ವರದಿಗಳು', issuesSolved: 'ಪರಿಹರಿಸಿದ ಸಮಸ್ಯೆಗಳು', openNow: 'ಈಗ ತೆರೆದಿರುವುದು', avgRes: 'ಸರಾಸರಿ ಪರಿಹಾರ ಸಮಯ',
      pillarsTitle: 'ನಮ್ಮ ಮುಖ್ಯ ಆಧಾರಸ್ತಂಭಗಳು', pillarsSub: 'ಈ ವೇದಿಕೆಯ ಪ್ರತಿಯೊಂದು ವೈಶಿಷ್ಟ್ಯವೂ ಈ ನಾಲ್ಕು ತತ್ವಗಳನ್ನು ಬಲಪಡಿಸುತ್ತದೆ.',
      p1: 'ಪಾರದರ್ಶಕತೆ', p1d: 'ಪ್ರತಿ ದೂರು ಮತ್ತು ಅದರ ಸ್ಥಿತಿ ಲೈವ್ ನಕ್ಷೆಯಲ್ಲಿ ಕಾಣುತ್ತದೆ.', p2: 'ಹೊಣೆಗಾರಿಕೆ', p2d: 'ಅಧಿಕಾರಿಗಳನ್ನು ನಿಯೋಜಿಸಿ ಪ್ರತಿ ಪರಿಹಾರವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ.',
      p3: 'ಭಾಗವಹಿಸುವಿಕೆ', p3d: 'ನಾಗರಿಕರು ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸಮಸ್ಯೆ ಮತ್ತು ಸಲಹೆ ನೀಡಬಹುದು.', p4: 'ಮಾಹಿತಿ ಆಧಾರಿತ', p4d: 'AI ಮತ್ತು ವಿಶ್ಲೇಷಣೆ ಪುನರಾವರ್ತಿತ ಸಮಸ್ಯೆ ಪ್ರದೇಶಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.',
      howTitle: 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ', step1: 'ವರದಿ ಮಾಡಿ', step1d: 'ಸಮಸ್ಯೆ ವಿವರಿಸಿ, ಫೋಟೋ ಸೇರಿಸಿ ಮತ್ತು ನಕ್ಷೆಯಲ್ಲಿ ಗುರುತಿಸಿ.', step2: 'AI ವರ್ಗೀಕರಣ', step2d: 'ವರ್ಗ ಮತ್ತು ಆದ್ಯತೆ ತಾನಾಗಿ ಪತ್ತೆಯಾಗುತ್ತದೆ.', step3: 'ಪರಿಹಾರ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', step3d: 'ಅಧಿಕಾರಿಗಳು ಸ್ಥಿತಿ ನವೀಕರಿಸುತ್ತಾರೆ, ನೀವು ಲೈವ್ ಆಗಿ ನೋಡಬಹುದು.',
      footer: 'ಉತ್ತಮ ಸ್ಥಳೀಯ ಆಡಳಿತಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ',
      af1: 'AI ಪ್ರತಿ ದೂರನ್ನು ವರ್ಗೀಕರಿಸುತ್ತದೆ', af2: 'ಪುನರಾವರ್ತಿತ ಸಮಸ್ಯೆ ಪ್ರದೇಶಗಳನ್ನು ನಕ್ಷೆ ತೋರಿಸುತ್ತದೆ', af3: 'ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸ್ಥಿತಿ ನೋಡಿ', createAccount: 'ಖಾತೆ ರಚಿಸಿ', welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ',
      haveAcc: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?', noAcc: 'ಹೊಸಬರೇ?', checkEmail: 'ಖಾತೆ ರಚಿಸಲಾಗಿದೆ. ಇಮೇಲ್ ದೃಢೀಕರಣ ಆನ್ ಇದ್ದರೆ, ಇಮೇಲ್‌ನಲ್ಲಿರುವ ಲಿಂಕ್ ತೆರೆದು ನಂತರ ಇಲ್ಲಿ ಲಾಗಿನ್ ಮಾಡಿ.',
      wrongLogin: 'ತಪ್ಪಾದ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.', notConfirmed: 'ಮೊದಲು ನಿಮ್ಮ ಇಮೇಲ್ ದೃಢೀಕರಿಸಿ, ನಂತರ ಲಾಗಿನ್ ಮಾಡಿ.', alreadyReg: 'ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಣಿಯಾಗಿದೆ. ಲಾಗಿನ್ ಮಾಡಿ.',
      linkExpired: 'ಆ ಇಮೇಲ್ ಲಿಂಕ್ ಅವಧಿ ಮುಗಿದಿದೆ. ನಿಮ್ಮ ಖಾತೆ ಈಗಾಗಲೇ ದೃಢೀಕೃತವಾಗಿರಬಹುದು, ಲಾಗಿನ್ ಮಾಡಿ ನೋಡಿ.',
      goodMorning: 'ಶುಭೋದಯ', goodAfternoon: 'ಶುಭ ಮಧ್ಯಾಹ್ನ', goodEvening: 'ಶುಭ ಸಂಜೆ', heroTag: 'ಸಮುದಾಯ ಹೀರೋ ಆಗುವ ದಾರಿಯಲ್ಲಿ!',
      issuesReported: 'ವರದಿ ಮಾಡಿದ ಸಮಸ್ಯೆಗಳು', dayStreak: 'ದಿನದ ಸರಣಿ', badges: 'ಬ್ಯಾಡ್ಜ್‌ಗಳು', points: 'ಅಂಕಗಳು', qaReport: 'ನಿಮ್ಮ ನಗರ ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಿ', earnPoints: 'ಬಹುಮಾನ ಗಳಿಸಿ', qaMap: 'ಹತ್ತಿರದ ಸಮಸ್ಯೆಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', live: 'ಲೈವ್',
      last7: 'ಕಳೆದ 7 ದಿನಗಳು', serviceLevel: 'ಸೇವಾ ಮಟ್ಟ', target: 'ಗುರಿ', feedbackRating: 'ಪ್ರತಿಕ್ರಿಯೆ ರೇಟಿಂಗ್', allTime: 'ಎಲ್ಲಾ ಕಾಲ', of5: '/ 5',
      totalComplaints: 'ಒಟ್ಟು ದೂರುಗಳು', recent: 'ಇತ್ತೀಚಿನ ದೂರುಗಳು', viewAll: 'ಎಲ್ಲಾ ನೋಡಿ', byCategory: 'ವರ್ಗದ ಪ್ರಕಾರ ದೂರುಗಳು', noData: 'ಇನ್ನೂ ಮಾಹಿತಿ ಇಲ್ಲ.',
      manageTrack: 'ನೀವು ವರದಿ ಮಾಡಿದ ಸಮಸ್ಯೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', totalReports: 'ಒಟ್ಟು ವರದಿಗಳು', yourReports: 'ನಿಮ್ಮ ವರದಿಗಳು', allYouReported: 'ನೀವು ವರದಿ ಮಾಡಿದ ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳು',
      noReports: 'ನೀವು ಇನ್ನೂ ಏನನ್ನೂ ವರದಿ ಮಾಡಿಲ್ಲ.', progress: 'ಪ್ರಗತಿ', viewDetails: 'ವಿವರ ನೋಡಿ', reportStats: 'ವರದಿ ಅಂಕಿಅಂಶಗಳು', activity: 'ನಿಮ್ಮ ವರದಿ ಚಟುವಟಿಕೆ',
      thisMonth: 'ಈ ತಿಂಗಳು', lastMonth: 'ಕಳೆದ ತಿಂಗಳು', reports: 'ವರದಿಗಳು', avgResTime: 'ಸರಾಸರಿ ಪರಿಹಾರ ಸಮಯ', officerNote: 'ಅಧಿಕಾರಿ ಟಿಪ್ಪಣಿ', yourRating: 'ನಿಮ್ಮ ರೇಟಿಂಗ್', rateThis: 'ಇದನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸಲಾಯಿತು ಎಂದು ರೇಟ್ ಮಾಡಿ',
      communityIssues: 'ಸಮುದಾಯ ಸಮಸ್ಯೆಗಳು', allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು', allStatus: 'ಎಲ್ಲಾ ಸ್ಥಿತಿ', issuesFound: 'ಸಮಸ್ಯೆಗಳು ಸಿಕ್ಕಿವೆ', hotspots: 'ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು', repeatedReports: 'ಪುನರಾವರ್ತಿತ ವರದಿಗಳು',
      all: 'ಎಲ್ಲಾ', categories: 'ವರ್ಗಗಳು', view: 'ನೋಟ', top: 'ಅಗ್ರ', newest: 'ಹೊಸದು', shareIdea: 'ಸಲಹೆ ಹಂಚಿಕೊಳ್ಳಿ', noIdeas: 'ಇಲ್ಲಿ ಇನ್ನೂ ಸಲಹೆಗಳಿಲ್ಲ. ಮೊದಲಿಗರಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ!',
      yourLevel: 'ನಿಮ್ಮ ಮಟ್ಟ', ptsToNext: 'ಅಂಕಗಳು ಬೇಕು:', maxLevel: 'ಅತ್ಯುನ್ನತ ಮಟ್ಟ ತಲುಪಿದ್ದೀರಿ!', unlocked: 'ಅನ್‌ಲಾಕ್', locked: 'ಲಾಕ್',
      badgeFirst: 'ಮೊದಲ ವರದಿ', badgeFirstD: 'ನಿಮ್ಮ ಮೊದಲ ವರದಿ ಸಲ್ಲಿಸಿ', badgeWatch: 'ನೆರೆಹೊರೆ ಕಾವಲು', badgeWatchD: '5 ವರದಿಗಳನ್ನು ಸಲ್ಲಿಸಿ', badgeHero: 'ಸಮುದಾಯ ಹೀರೋ', badgeHeroD: '10 ವರದಿಗಳನ್ನು ಸಲ್ಲಿಸಿ',
      badgeSolver: 'ಸಮಸ್ಯೆ ಪರಿಹಾರ', badgeSolverD: 'ನಿಮ್ಮ ಒಂದು ಸಮಸ್ಯೆ ಪರಿಹಾರವಾಗಲಿ', badgeIdea: 'ಸಲಹೆಗಾರ', badgeIdeaD: 'ಒಂದು ಸಲಹೆ ಹಂಚಿಕೊಳ್ಳಿ', badgeVoter: 'ಸಕ್ರಿಯ ಮತದಾರ', badgeVoterD: '5 ಸಮಸ್ಯೆ ಅಥವಾ ಸಲಹೆಗಳನ್ನು ಬೆಂಬಲಿಸಿ',
      rw1: 'ಮೆಚ್ಚುಗೆ ಪ್ರಮಾಣಪತ್ರ', rw2: 'ತಿಂಗಳ ವಿಶೇಷ ನಾಗರಿಕ', rw3: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಅಧಿಕಾರಿಯನ್ನು ಭೇಟಿಯಾಗಿ',
      complaintsDash: 'ದೂರುಗಳ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', realtime: 'ಎಲ್ಲಾ ದೂರುಗಳ ನೇರ ಅವಲೋಕನ', complaintLocations: 'ದೂರುಗಳ ಸ್ಥಳಗಳು', openComplaints: 'ತೆರೆದ ದೂರುಗಳು', overdue: 'ವಿಳಂಬವಾದ ದೂರುಗಳು',
      complaintsToday: 'ಇಂದಿನ ದೂರುಗಳು', byDept: 'ವಿಭಾಗದ ಪ್ರಕಾರ ದೂರುಗಳು', trend7: 'ದೂರುಗಳ ಪ್ರವೃತ್ತಿ (ಕಳೆದ 7 ದಿನ)', worklist: 'ಕೆಲಸದ ಪಟ್ಟಿ (ಹೆಚ್ಚಿನ ಆದ್ಯತೆ ಮೊದಲು)', updateStatus: 'ಸ್ಥಿತಿ ನವೀಕರಿಸಿ', save: 'ಉಳಿಸಿ', allDone: 'ಯಾವುದೂ ಬಾಕಿ ಇಲ್ಲ. ಉತ್ತಮ ಕೆಲಸ!',
      analyticsSub: 'ನೇರ ಮಾಹಿತಿಯಿಂದ ಚಾರ್ಟ್ ಮತ್ತು ವರದಿಗಳು', downloadCsv: 'CSV ಡೌನ್‌ಲೋಡ್', highOpen: 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆಯ ತೆರೆದವು', byStatus: 'ಸ್ಥಿತಿಯ ಪ್ರಕಾರ', byWard: 'ವಾರ್ಡ್ ಪ್ರಕಾರ', noHotspots: 'ಇನ್ನೂ ಪುನರಾವರ್ತಿತ ಸಮಸ್ಯೆ ಪ್ರದೇಶಗಳಿಲ್ಲ.', pythonOn: 'ಪೈಥಾನ್ ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕಗೊಂಡಿದೆ',
      users: 'ಬಳಕೆದಾರರು', allComplaints: 'ಎಲ್ಲಾ ದೂರುಗಳು', loadFail: 'ಮಾಹಿತಿ ಲೋಡ್ ಆಗಲಿಲ್ಲ:', runSchema: 'Supabase SQL Editor ನಲ್ಲಿ supabase/schema.sql ಚಲಾಯಿಸಿದ್ದೀರಿ ಎಂದು ಖಚಿತಪಡಿಸಿ, ನಂತರ ರಿಫ್ರೆಶ್ ಮಾಡಿ.',
      cat_Sanitation: 'ನೈರ್ಮಲ್ಯ', cat_WaterSupply: 'ನೀರು ಸರಬರಾಜು', cat_Drainage: 'ಚರಂಡಿ', cat_Electricity: 'ವಿದ್ಯುತ್', cat_HealthHospitals: 'ಆರೋಗ್ಯ ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳು', cat_EducationSchools: 'ಶಿಕ್ಷಣ ಮತ್ತು ಶಾಲೆಗಳು', cat_GovernmentServices: 'ಸರ್ಕಾರಿ ಸೇವೆಗಳು', cat_ParksPublicSpaces: 'ಉದ್ಯಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳು', cat_PublicSafety: 'ಸಾರ್ವಜನಿಕ ಸುರಕ್ಷತೆ', cat_Other: 'ಇತರೆ'
    }
  };
  Object.assign(D.en, {
    wards: 'Wards', wardLabel: 'Your ward', chooseWard: 'Choose your ward', selectWard: 'Select your ward', wardReq: 'Please select your ward.',
    welcomeWard: 'Welcome to Ward', yourMla: 'Your MLA', constituency: 'Constituency', changeWard: 'Change ward', saveWard: 'Save ward', wardSaved: 'Ward saved',
    wardPickSub: 'We show your local MLA and send your reports to your ward.', noMla: 'MLA details not added yet', wardsSub: 'Complaints reported in every ward',
    wardNo: 'Ward No.', mlaName: 'MLA name', mlaParty: 'Party', mlaPhoto: 'MLA photo', photoUrl: 'Photo link (URL)', orUpload: 'or upload a photo', editMla: 'Edit MLA',
    applyAll: 'Apply to every ward in this constituency', openCount: 'Open', backWards: 'All wards', noWardComplaints: 'No complaints in this ward yet.',
    importWards: 'Import ward list', importHelp: 'Paste one ward per line: ward_no, ward_name, constituency, mla_name, mla_party, photo_url (last 3 are optional). Wards with the same number are updated.',
    importBtn: 'Import', imported: 'wards imported', searchWard: 'Search ward…', allWards: 'All wards', yourWardTag: 'Your ward', unassigned: 'No ward'
  });
  Object.assign(D.kn, {
    wards: 'ವಾರ್ಡ್‌ಗಳು', wardLabel: 'ನಿಮ್ಮ ವಾರ್ಡ್', chooseWard: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಆರಿಸಿ', selectWard: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ', wardReq: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ.',
    welcomeWard: 'ವಾರ್ಡ್‌ಗೆ ಸ್ವಾಗತ', yourMla: 'ನಿಮ್ಮ ಶಾಸಕರು', constituency: 'ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರ', changeWard: 'ವಾರ್ಡ್ ಬದಲಿಸಿ', saveWard: 'ವಾರ್ಡ್ ಉಳಿಸಿ', wardSaved: 'ವಾರ್ಡ್ ಉಳಿಸಲಾಗಿದೆ',
    wardPickSub: 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ಶಾಸಕರನ್ನು ತೋರಿಸುತ್ತೇವೆ ಮತ್ತು ನಿಮ್ಮ ವರದಿಗಳನ್ನು ನಿಮ್ಮ ವಾರ್ಡ್‌ಗೆ ಕಳುಹಿಸುತ್ತೇವೆ.', noMla: 'ಶಾಸಕರ ವಿವರ ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ', wardsSub: 'ಪ್ರತಿ ವಾರ್ಡ್‌ನಲ್ಲಿ ವರದಿಯಾದ ದೂರುಗಳು',
    wardNo: 'ವಾರ್ಡ್ ಸಂ.', mlaName: 'ಶಾಸಕರ ಹೆಸರು', mlaParty: 'ಪಕ್ಷ', mlaPhoto: 'ಶಾಸಕರ ಫೋಟೋ', photoUrl: 'ಫೋಟೋ ಲಿಂಕ್ (URL)', orUpload: 'ಅಥವಾ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ', editMla: 'ಶಾಸಕರ ವಿವರ ಬದಲಿಸಿ',
    applyAll: 'ಈ ಕ್ಷೇತ್ರದ ಎಲ್ಲಾ ವಾರ್ಡ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸಿ', openCount: 'ತೆರೆದ', backWards: 'ಎಲ್ಲಾ ವಾರ್ಡ್‌ಗಳು', noWardComplaints: 'ಈ ವಾರ್ಡ್‌ನಲ್ಲಿ ಇನ್ನೂ ದೂರುಗಳಿಲ್ಲ.',
    importWards: 'ವಾರ್ಡ್ ಪಟ್ಟಿ ಆಮದು', importHelp: 'ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು ವಾರ್ಡ್: ward_no, ward_name, constituency, mla_name, mla_party, photo_url (ಕೊನೆಯ 3 ಐಚ್ಛಿಕ).',
    importBtn: 'ಆಮದು', imported: 'ವಾರ್ಡ್‌ಗಳು ಆಮದಾದವು', searchWard: 'ವಾರ್ಡ್ ಹುಡುಕಿ…', allWards: 'ಎಲ್ಲಾ ವಾರ್ಡ್‌ಗಳು', yourWardTag: 'ನಿಮ್ಮ ವಾರ್ಡ್', unassigned: 'ವಾರ್ಡ್ ಇಲ್ಲ'
  });
  var lang = 'en';
  try { lang = localStorage.getItem('cv_lang') || 'en'; } catch (e) { lang = 'en'; }
  if (!D[lang]) lang = 'en';
  window.t = function (k) { return (D[lang] && D[lang][k]) || D.en[k] || k; };
  window.getLang = function () { return lang; };
  window.setLang = function (l) {
    if (!D[l]) return;
    lang = l;
    try { localStorage.setItem('cv_lang', l); } catch (e) { /* private mode */ }
    document.documentElement.lang = l;
  };
  window.__I18N = D;
})();
