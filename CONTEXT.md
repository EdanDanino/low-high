# 🃏 High-Low Card Game - Project Context

## 📋 תיאור הפרויקט

משחק קלפים "נמוך גבוה" מלא עם TypeScript, React, Node.js ו-WebRTC.
המטרה: לנחש 5 קלפים ברציפות - האם הקלף הבא יהיה גבוה או נמוך יותר.

## 🏗️ ארכיטקטורה

### Frontend (Client)

- **Framework**: React 18.2 + TypeScript 5.3
- **Styling**: Tailwind CSS 3.3
- **State Management**: useReducer (במקום useState)
- **Icons**: Lucide React
- **Build Tool**: Vite 5.0

### Backend (Server)

- **Runtime**: Node.js + TypeScript
- **Framework**: Express 4.18
- **WebSocket**: Socket.IO 4.7
- **Real-time**: WebRTC (לא מושלם עדיין)

## 📁 מבנה הפרויקט

high-low-game/
├── client/ # Frontend React + TypeScript
│ ├── src/
│ │ ├── types/
│ │ │ └── game.types.ts # כל ה-TypeScript interfaces
│ │ ├── components/
│ │ │ ├── PlayingCard.tsx ✅ מוכן
│ │ │ ├── CardHistory.tsx ✅ מוכן
│ │ │ ├── VictorySummary.tsx ✅ מוכן
│ │ │ ├── ModeSelector.tsx ✅ מוכן
│ │ │ ├── PlayerSetup.tsx ✅ מוכן
│ │ │ ├── GameStats.tsx ✅ מוכן
│ │ │ ├── GameHeader.tsx ✅ מוכן
│ │ │ ├── GameActions.tsx ⚠️ חסר (צריך ליצור)
│ │ │ └── MultiplayerBar.tsx ⚠️ חסר (צריך ליצור)
│ │ ├── hooks/
│ │ │ └── useGameReducer.ts ✅ מוכן - מאחד את כל ה-state
│ │ ├── utils/
│ │ │ └── cardUtils.ts ✅ מוכן
│ │ ├── constants.ts ✅ מוכן
│ │ ├── App.tsx ✅ מוכן
│ │ └── main.tsx ⚠️ צריך ליצור
│ ├── public/
│ │ └── index.html ⚠️ צריך ליצור
│ ├── tsconfig.json ✅ מוכן
│ ├── tsconfig.node.json ⚠️ צריך ליצור
│ ├── vite.config.ts ⚠️ צריך ליצור
│ ├── tailwind.config.js ⚠️ צריך ליצור
│ ├── postcss.config.js ⚠️ צריך ליצור
│ └── package.json ✅ מוכן
│
└── server/ # Backend Node.js + TypeScript
├── src/
│ ├── types/
│ │ └── game.types.ts ✅ מוכן
│ ├── controllers/
│ │ └── game.controller.ts ✅ מוכן
│ ├── services/
│ │ └── room.service.ts ✅ מוכן
│ ├── utils/
│ │ └── deck.utils.ts ✅ מוכן
│ └── server.ts ✅ מוכן
├── tsconfig.json ✅ מוכן
└── package.json ✅ מוכן

## 🎮 מצבי משחק

### 1. **Solo Mode** 💰

- משחק רגיל עם יתרה של 1000₪
- הימור רגיל + בונוס אופציונלי
- זכייה: 1.5x ההימור

### 2. **Training Mode** 🎓

- כסף בלתי מוגבל (∞)
- מושלם לתרגול
- אין הפסדים אמיתיים

### 3. **Multiplayer Mode** 👥

- 2-4 שחקנים
- כל שחקן משחק בתורו
- יתרה נפרדת לכל שחקן

## 🎯 חוקי המשחק

### ערכי קלפים

A = 14 (הגבוה ביותר)
K = 13
Q = 12
J = 11
10-2 = ערך המספר

### חוקים מיוחדים

- **אס (A)**: ניתן לנחש רק "נמוך" (~94% הצלחה)
- **שתיים (2)**: ניתן לנחש רק "גבוה" (~86% הצלחה)
- **מלך (K)**: חופש מלא

### תשלומים

- **זכייה רגילה**: 1.5:1 (150₪ על הימור של 100₪)
- **בונוס זוג**: 5:1 (100₪ על הימור של 20₪)

## 🔧 טכנולוגיות מרכזיות

### State Management

המשחק משתמש ב-**useReducer** במקום useState מרובים:

```typescript

```
