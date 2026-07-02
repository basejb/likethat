[English](README.md) · 한국어

# likethat

> Steal the mood, not the pixels — 저 사이트처럼, 근데 내 서비스답게.

![likethat — 커맨드 한 줄로 참고 사이트를 나만의 디자인 시스템으로](docs/hero.png)

**마음에 드는 레포나 사이트의 디자인(색·폰트·간격·모서리·그림자·모션·레이아웃·문구 톤)을 읽어와, 지금 만드는 서비스에 어울리게 맞춰 코드에 직접 입혀주는 스킬 + 서브에이전트.**

`/likethat https://mastra.ai` — 이 한 줄이면 됩니다. likethat은 참고 소스들의 디자인 어휘(토큰·타이포·간격·레이아웃·컴포넌트 관례·카피 톤)를 추출하고, 현재 작업 중인 레포의 서비스 성격을 짧게 인터뷰한 뒤, 그 서비스에 **어울리는 무드를 합성**해 디자인 시스템(문서 + 토큰 + 실제 코드)으로 확립합니다. 참고는 **팔레트지 템플릿이 아닙니다** — 통째로 베끼지 않고, 여러 참고의 DNA를 차원별로 취합해 이 서비스에 맞게 재조합합니다. (URL을 픽셀 단위로 복제하는 클론과는 다릅니다.)

**도그푸딩 쇼케이스:** 이 레포의 랜딩페이지 [`site/`](site/)와 디자인 문서 [`docs/likethat/`](docs/likethat/)는 이 스킬을 **이 레포 자신에게** 실행해 만든 결과물입니다 — 참고는 [mastra.ai](https://mastra.ai), 빈 디렉토리에서 완성된 랜딩페이지까지 한 번의 요청.

## 빠른 시작

```bash
# 1. 스킬 받기
git clone https://github.com/basejb/likethat
cd likethat

# 2. ~/.claude/ 로 전역 설치 (심링크 아닌 복사 — 어느 레포에서든 동작,
#    이 클론을 지워도 유지됨)
node scripts/install-global.mjs

# 3. 스타일을 입히고 싶은 프로젝트에서 실행
cd ~/your-project
claude
> /likethat https://mastra.ai
```

Cursor·Codex·Windsurf·Gemini CLI·OpenCode·Copilot·Amazon Q·Continue·Augment 사용자는 이 레포의 플랫폼 디렉토리(`.cursor/`, `.codex/`, …)에서 해당 커맨드 파일을 프로젝트로 복사하면 됩니다 — 전부 같은 SKILL.md에서 생성됩니다.

## 구성

```
.claude/
  skills/likethat/SKILL.md     # 스킬 본체 (Phase 0~5 파이프라인)
  agents/design-analyzer.md    # 읽기 전용 DNA 추출 서브에이전트 (참고 레포 비파괴)
  agents/design-applier.md     # 워크트리 빌더 서브에이전트 (토큰/컴포넌트 적용)
scripts/
  sync-skills.mjs              # 스킬을 9개 AI 코딩 플랫폼으로 배포
  install-global.mjs           # 스킬 + 서브에이전트를 ~/.claude/ 로 전역 설치
site/                          # 이 프로젝트의 랜딩페이지 — likethat을 자기 자신에게 돌려 제작
docs/likethat/                 # 그 실행의 DESIGN.md + DNA 리포트 (도그푸딩 쇼케이스)
<platform dirs>                # .codex .github .cursor .windsurf .gemini
                               # .opencode .augment .continue .amazonq (자동 생성)
```

## 사용법

**무드를 적용하고 싶은 레포에서** 스킬을 호출합니다 (Claude Code 등). 인자로는 **참고 소스**를 하나 이상 넘깁니다 — 로컬 레포 경로, 웹 URL, 또는 둘을 섞어서:

```
/likethat <참고1> [<참고2> ...]
```

각 참고는 자동 판별됩니다 — `http(s)://`로 시작하면 **웹 URL**(원하는 무드의 사이트), 아니면 **로컬 레포 경로**.

### 예시

```bash
# 1) 로컬 레포 한 개를 참고로
/likethat ~/Repositories/linear-clone

# 2) 로컬 레포 여러 개 (차원별로 취합됨)
/likethat ~/Repositories/app-a ~/Repositories/app-b

# 3) 마음에 드는 사이트의 무드를 참고로
/likethat https://linear.app

# 4) 섞어서 — "이 레포 구조 + 저 사이트 무드"
/likethat ~/Repositories/my-app https://vercel.com https://stripe.com

# 5) 인자 없이 호출하면, 인터뷰 단계에서 참고 경로/URL을 물어봄
/likethat
```

> URL은 **재현할 페이지가 아니라 무드 레퍼런스**입니다. 픽셀 단위 복제를 원하면 이 스킬이 아니라 clone류 스킬을 쓰세요. likethat은 여러 참고의 디자인 어휘를 뜯어 **당신 서비스에 맞게 재합성**합니다.

### 실행 흐름 (한눈에)

1. **인터뷰** — 이 서비스가 뭘 하는지·주 사용자·원하는 톤을 짧게 물어봄 ("모르겠다, 참고 보고 제안해줘" 선택 가능). 응답이 없으면 권장안으로 진행하고 완료 보고에 가정을 명시.
2. **참고 분석** — 참고마다 `design-analyzer`가 병렬로 디자인 DNA(색·타이포·간격·라운드·모션·레이아웃·카피 톤)를 추출 → `docs/likethat/dna/<이름>.md`.
   - 로컬 레포: 파일 파싱. URL: 브라우저 MCP 있으면 computed-styles+스크린샷, 없으면 WebFetch.
3. **합성** — 서비스 맥락을 1순위 필터로 DNA를 재조합. 애매한 갈림길만 골라 다시 물어봄(미니 프리뷰 첨부).
4. **적용** — 확정 무드를 `docs/likethat/DESIGN.md`로 쓰고, 토큰을 `globals.css`·폰트를 `layout.tsx`에, 대표 컴포넌트/레이아웃을 병렬 `design-applier`로 실제 코드에 적용 (git이면 워크트리, 아니면 배타적 파일 소유권).
5. **프리뷰** — `/design-preview` 임시 라우트로 색·타이포·컴포넌트를 한 페이지에서 확인. `npm run build` 그린 + 스크린샷 폴리시 루프.

앱이 아직 없는 레포에서 "랜딩페이지 만들어줘"처럼 요청하면, 스캐폴딩(예: create-next-app)부터 해서 그 앱을 대상으로 잡습니다 (루트에 다른 파일이 있으면 서브디렉토리 권장).

### 산출물

현재 작업 중인 레포에 씁니다:

```
docs/likethat/DESIGN.md           # 디자인 시스템 단일 진실 소스 (무드/토큰/컴포넌트 계획)
docs/likethat/dna/<이름>.md        # 참고별 추출 DNA 리포트 (감사용)
<탐지된 글로벌 스타일시트>            # 확정 토큰(색/타이포/간격/라운드/모션) 반영
<탐지된 루트 레이아웃/폰트 엔트리>     # 확정 폰트 반영
<탐지된 컴포넌트 디렉토리>/…          # 무드를 체화한 대표 컴포넌트
<프레임워크에 맞는 프리뷰 라우트>      # 임시 프리뷰 (배포 전 삭제 가능)
```

> **경로는 하드코딩이 아니라 탐지됩니다.** Phase 0에서 레포 구조를 감지해 실제 엔트리 포인트를 찾습니다 — 예: Next App Router면 `src/app/globals.css`+`src/app/layout.tsx`, Vite면 `src/index.css`+`src/main.tsx`, Remix면 `app/root.tsx`, Next Pages Router면 `pages/_app.tsx`. **모노레포**(`apps/`·`packages/`·workspaces)면 어느 앱/패키지에 적용할지 먼저 물어본 뒤 그 대상 기준으로 씁니다. 인식 가능한 웹 엔트리가 없으면 루트에 임의로 만들지 않고 사용자에게 위치를 확인합니다.

모든 산출물 경로는 **현재 레포(또는 선택한 모노레포 대상) 기준 상대경로**라, 전역 설치해도 어느 프로젝트에서 호출하든 그 구조에 맞게 동작합니다.

## 스킬 수정 시

`SKILL.md`나 에이전트 정의를 고친 뒤:

```bash
node scripts/sync-skills.mjs       # 플랫폼별 커맨드 파일 재생성
node scripts/install-global.mjs    # 전역 사본 갱신
```

## 라이선스

[MIT](LICENSE)
