/*connecting js to html*/
const STORAGE_KEY ="study_session_tracker_sessions"
//dom elements
const subjectInput=document.getElementById("subject-input");
const minutesInput=document.getElementById("minutes-input");
const presetButtons=document.querySelectorAll(".preset-btn");
const timerDisplay=document.getElementById("timer-display");
const timerStatus=document.getElementById("timer-status");
const progressBar=document.getElementById("progress-bar");
const starPauseBtnt=document.getElementById("start-pause");
const resetBtn=document.getElementById("reset-btn");
const saveEarlyBtn=document.getElementById("save-early-btn");
const clearHistoryBtn=document.getElementById("clear-history-btn");
const totalSessionsEl = document.getElementById("total-sessions");
const totalMinutesEl = document.getElementById("total-minutes");
const emptyStateEl = document.getElementById("empty-state");
const sessionListEl = document.getElementById("session-list");
