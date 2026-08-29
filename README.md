# 🌲 유교숲 (Yugyo Forest)

> 유치원 선생님들을 위한 자료 공유 및 커뮤니티 서비스

유교숲은 유치원 교사들이 교육 자료와 현장 노하우를 자유롭게 공유하고,
필요한 자료를 쉽게 찾을 수 있도록 만드는 교사 전용 커뮤니티입니다.

교사 인증을 통해 커뮤니티의 신뢰성을 확보하고,
검증된 사용자들이 자료와 정보를 공유할 수 있는 환경을 목표로 합니다.

---

## ✨ 주요 기능

### 👤 회원

- 이메일 회원가입 및 로그인
- 이메일 인증
- 교사 인증
- 인증 상태 관리

### 📚 자료 공유

- 교육 자료 업로드
- 자료 다운로드
- 카테고리별 자료 탐색
- 자료 검색

### 💬 커뮤니티

- 게시글 작성
- 댓글
- 정보 및 노하우 공유

### 🛡️ 관리자

- 교사 인증 신청 확인
- 교사 인증 승인 / 거절
- 사용자 관리
- 게시글 및 자료 관리

---

## 🔐 교사 인증

유교숲의 주요 기능은 교사 인증을 완료한 사용자만 이용할 수 있도록 설계합니다.

회원 상태는 다음과 같이 관리합니다.

| 상태 | 설명 |
| --- | --- |
| `pending` | 교사 인증 대기 |
| `approved` | 교사 인증 완료 |
| `rejected` | 교사 인증 거절 |

인증 자료는 Private Storage에 저장하고,
인증 완료 후 불필요한 원본 서류를 장기간 보관하지 않는 방향으로 설계합니다.

---

## 🛠️ Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend

- Supabase
- PostgreSQL
- Supabase Auth
- Supabase Storage

### Deployment

- Git
- GitHub
- Vercel

---

## 📁 Project Structure

```text
yugyo-forest/
├── app/
│   ├── login/
│   ├── signup/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── lib/
│   └── supabase/
│       └── client.ts
│
├── public/
├── .env.local
├── package.json
└── README.md
```
---

## ✅ Development Status
### 완료
- [X] Next.js 프로젝트 생성
- [X] 랜딩 페이지
- [X] 로그인 UI
- [X] 회원가입 UI
- [X] 페이지 라우팅
- [X] GitHub Repository 연결
- [X] Supabase 프로젝트 연결
- [X] Supabase Auth 회원가입
- [X] 이메일 인증

### 개발 예정
- [ ] 로그인 기능
- [ ] profiles 테이블
- [ ] 교사 인증
- [ ] 인증 서류 업로드
- [ ] 관리자 인증 승인 / 거절
- [ ] 사용자 접근 권한 관리
- [ ] 메인 페이지
- [ ] 자료 게시판
- [ ] 자료 업로드
- [ ] 검색 및 카테고리
- [ ] 커뮤니티
- [ ] 마이페이지
- [ ] 관리자 페이지
- [ ] vercel 배포

---

## 🌱 Project Status
현재 **MVP 개발 중**입니다.  
현재 단계 :   
회원가입 → 이메일 인증 → Supabase Auth 사용자 생성  
다음 단계 :  
데이터베이스 및 교사 인증 설계