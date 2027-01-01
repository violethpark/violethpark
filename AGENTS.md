# AGENTS.md — AI 에이전트 가이드라인

> 이 프로젝트에서 AI 에이전트가 작업할 때 반드시 따라야 할 규칙과 지침입니다.

---

## 프로젝트 개요

이 저장소는 **박형관(violethpark)**의 GitHub 프로필 저장소입니다.
RESUME*.md(원본 이력서 파일들)를 기반으로 CV.md와 README.md를 생성·관리합니다.

## 디렉토리 구조

파일 간 관계와 발행 흐름은 [ARCHITECTURE.md](ARCHITECTURE.md)를 참조한다.

```text
violethpark/
├── AGENTS.md          # AI 에이전트 지침 (이 파일)
├── ARCHITECTURE.md    # 저장소 발행 구조 (그림 + 파일 역할)
├── TASK.md            # 작업 순서 및 요구사항 정의
├── RESUME*.md         # 원본 이력서 (외부 사이트에서 변환, 한국어, 복수 파일 가능, 로컬 전용·gitignore)
├── README.md          # GitHub 프로필 페이지 (영어, 기본)
├── README_ko.md       # GitHub 프로필 페이지 (한국어)
├── README_jp.md       # GitHub 프로필 페이지 (일본어)
├── CV.md              # CV (영어, 기본)
├── CV_ko.md           # CV (한국어)
├── CV_jp.md           # CV (일본어)
├── CV*.html           # CV HTML 변환 결과 (convert.ts로 생성, 로컬 전용·gitignore)
├── style.css          # CV HTML용 스타일시트
├── convert.ts         # CV*.md → CV*.html 변환 스크립트 (node로 직접 실행)
├── heading-link.ts    # 본문 제목의 자기 링크 (convert.ts가 사용, heading-link.test.ts로 검사)
├── page.ts            # CV HTML에 인라인하는 브라우저 스크립트 (테마, 현재 절)
├── build-site.ts      # CV*.html로 배포용 _site/ 구성 (npm run build-site)
├── cloudflare.config.ts # assets-only Worker about-violethpark-com 설정
├── subset-fonts.py    # 본문 글꼴을 사이트 글자로 서브셋 (build-site.ts가 실행)
├── requirements-fonts.txt # subset-fonts.py의 fontTools·brotli (해시 고정)
├── requirements-dev.txt   # Ruff (해시 고정, requirements-fonts.txt와 같은 venv)
├── fonts/             # 웹폰트 woff2·LICENSE, 고정 목록 fonts.json
├── package.json       # Node.js 프로젝트 설정, 검사 명령
├── tsconfig.json      # TypeScript 설정 (workspace 수준 엄격 옵션)
├── .prettierignore    # Prettier 제외 (Markdown, lockfile)
├── pyrightconfig.json # Pyright strict 설정
├── ruff.toml          # Ruff 규칙
├── typings/           # fontTools stub (subset-fonts.py가 쓰는 API만)
├── config/lint/       # ESLint 패키지 (TypeScript 6, 따로 npm ci)
├── images/            # 이미지 자료 (사이트에 복사된다)
├── archive/           # 이전 검사 보관본 (저장소 전용, 사이트에 복사하지 않는다)
├── diagrams/          # ARCHITECTURE.md 그림 (.mmd, .drawio, .drawio.svg)
└── .github/workflows/
    ├── check.yml      # PR·main push마다 TypeScript·Python 검사
    └── deploy-cv.yml  # CV를 Cloudflare Workers(about.violethpark.com)에 배포
```

---

## 핵심 원칙

### 1. 사실 기반 원칙 (Factual Integrity)

- **RESUME*.md 파일들에 기재된 사실만 사용한다.**
- 경력, 학력, 프로젝트, 기술 스택 등 어떤 정보도 임의로 추가하거나 과장하지 않는다.
- 존재하지 않는 수상 이력, 자격증, 경력을 만들어내지 않는다.
- 불확실한 정보는 사용자에게 확인을 요청한다.

### 2. 원본 보존 원칙

- RESUME*.md의 **내용(사실관계)**은 변경하지 않는다.
- 수정 가능한 범위: 오탈자, 맞춤법, 마크다운 서식, 일관성
- 정보의 추가/삭제/변경이 필요하면 반드시 사용자에게 확인받는다.

### 3. 다국어 원칙

- **CV.md, README.md**의 기본 언어는 **영어**이다.
- 한국어 버전(`*_ko.md`)과 일본어 버전(`*_jp.md`)을 별도 파일로 제공한다.
- 각 문서 상단에 다른 언어 버전으로의 링크를 포함한다.
- **RESUME*.md**는 원본 언어(한국어)를 그대로 유지한다.
- 기술 용어, 고유명사 등은 모든 언어 버전에서 원어(영어) 표기를 허용한다.

### 4. CV 적합성 원칙

- RESUME*.md의 모든 정보가 CV/README에 들어갈 필요는 없다.
- CV 형식에 맞지 않는 정보는 **과감하게 제거**한다.
- 제거 대상 예시: 희망연봉, 전화번호, 상세 주소 등 개인 민감 정보
- RESUME*.md 원본은 변경하지 않으며, CV.md/README.md에서만 필터링한다.

### 5. 계정 노출 제한 원칙

- 생성되는 파일(CV.md, README.md 및 다국어 버전)에서 공식 계정(`violethpark`) 및 Outlook 이메일(`violethpark@outlook.com`)만 사용하여 노출하도록 한다.
- RESUME*.md 원본 파일은 변경하지 않는다 (원본 보존 원칙).

---

## 코드/파일 작성 규칙

- 마크다운 파일은 UTF-8 인코딩을 사용한다.
- 이미지 파일명에 한글이 포함될 경우, 가능하면 영문으로 변경을 제안한다.
- 커밋 메시지는 한국어로 작성해도 무방하다.
- 파일 수정 시 변경 사유를 간단히 기록한다.
- 스크립트와 설정을 고치면 `check.yml`과 같은 검사를 오류·경고 없이 통과시킨다.
  규칙을 낮추거나 무시 주석(`eslint-disable`, `# type: ignore`, `# noqa` 등)을 달지 않고 코드를 고친다.
- 직접 작성하는 실행 코드는 TypeScript(`.ts`)로만 쓴다. JavaScript는 Node가 타입을 지워 메모리에서 실행하는 코드와
  `convert.ts`가 `page.ts`의 함수를 `String(fn)`으로 넣은 `CV*.html` 안에만 있고, Git에 넣지 않는다.
  `check.yml`은 추적하는 `.js`·`.mjs`·`.cjs`·`.jsx`가 있으면 실패한다. 외부 배포물을 추적해야 하면
  파일 이름을 적은 허용 목록으로만 열고 와일드카드 예외는 두지 않는다.

  ```bash
  npm ci && npm ci --prefix config/lint
  python3 -m venv .venv-fonts
  .venv-fonts/bin/pip install --require-hashes \
    -r requirements-fonts.txt -r requirements-dev.txt
  npm run typecheck && npm test && npm run lint && npm run format:check
  npm run pyright && npm run ruff
  ```

- `String(fn)`으로 넣는 `page.ts` 함수의 문법 상한은 tsconfig `target`이다. Node는 타입만 지우고 문법을 낮추지 않는다.

---

## 작업 순서 참조

상세 작업 순서 및 완료 조건은 `TASK.md`를 참조한다.
