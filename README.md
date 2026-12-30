# UNIST Safe AI Lab 홈페이지 관리 안내

## ZIP으로 다운로드해서 열기

[GitHub 저장소](https://github.com/safeai-unist/safeai-unist.github.io)에서 **Code → Download ZIP**을 선택한 뒤 압축을 모두 풉니다. 압축을 푼 폴더 안에서 `index.html`을 브라우저로 열면 별도 설치 없이 홈페이지를 볼 수 있습니다.

다른 컴퓨터로 옮길 때는 `index.html`과 같은 위치에 있는 `.js`, `.css` 파일과 `pages/`, `styles/`, `assets/` 폴더를 함께 복사하세요. GitHub에서 받은 ZIP에는 선택한 브랜치에 푸시된 변경 사항만 포함됩니다.

## 로컬에서 확인하기

저장소 최상위의 `index.html`을 브라우저로 열면 됩니다. 별도 빌드나 데이터베이스는 필요하지 않습니다. 로컬 주소로 확인하려면 저장소 폴더에서 다음 명령을 실행하세요.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

[홈페이지](http://127.0.0.1:8765/#home)를 열고 수정한 뒤 새로고침하세요. 서버를 종료할 때는 터미널에서 Ctrl+C를 누릅니다. 파일을 로컬에서 저장해도 공개 사이트에는 자동으로 반영되지 않습니다.

## 콘텐츠 수정

`content.js`에서 기존 항목을 복사해 값을 수정하세요. 사진은 `assets/`에 넣고 파일명 대소문자까지 정확히 맞춥니다. 게시 전에 사진과 연락처의 공개 범위를 확인하세요.

| 항목 | 수정 방법 |
| --- | --- |
| 홈 | `home`에서 문구, `bannerImage`, `bannerAlt`, `bannerPosition`을 변경합니다. |
| 교수님 | `professor`에서 소개와 사진, 연락처를 수정합니다. 연구 소개와 학력, 경력은 `pages/people.js`에서 관리합니다. |
| 구성원 | `members`에서 해당 그룹의 `people`에 추가합니다. `role`은 과정, `labRole`은 선택 사항인 직책입니다. 졸업생은 기존 항목을 `Alumni` 그룹으로 옮깁니다. |
| 연구 분야 | `researchTopics`의 소개, 질문, 연구 방법을 수정합니다. `id`는 페이지 주소와 논문 분류에 함께 사용합니다. 방법 이름을 바꾸면 `pages/research.js`의 아이콘 이름도 확인하세요. |
| 프로젝트 | `projects`의 상태는 `Ongoing` 또는 `Completed`입니다. `description`은 ‘지원 기관 · 역할’ 형식으로 작성합니다. |
| 강의 | `courses`에 학기, 과목명, 수준을 기록합니다. 학기는 연도 다음에 계절을 씁니다. |
| 앨범 | `memories`에 제목, 연도가 포함된 날짜, 설명과 사진 경로를 입력합니다. 첫 사진이 표지입니다. |

### 논문 추가

`publications`에서 비슷한 논문을 복사하고 제목, 저자, 학회명, 연도를 수정합니다. 연도는 숫자로 입력합니다.

- `type`은 `Conference` 또는 `Journal`, `scope`는 `International` 또는 `Domestic`입니다.
- `topics`에 `privacy`, `fairness`, `security`, `learning` 중 해당하는 값을 넣습니다. 예를 들어 `["privacy", "security"]`는 두 필터에 모두 포함됩니다. 각 연구 상세 페이지에는 해당 주제의 최신 논문 세 편이 표시됩니다.
- `paperUrl`과 `githubUrl`은 논문별로 직접 입력합니다. 링크가 없는 항목은 생략합니다.
- `highlightedAuthors`에 등록된 이름은 굵게 표시됩니다. 저자 순서와 기호는 원문을 확인하세요.

## 코드 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 헤더, 메뉴, 푸터 및 스타일과 스크립트 로딩 순서 |
| `shared.js` | 공통 데이터 참조, HTML 이스케이프, 페이지 제목과 탭 |
| `app.js` | 주소의 # 뒤 경로에 따라 화면을 전환하고 메뉴와 필터를 초기화 |
| `pages/` | Home, People, Research, Projects, Publications, Courses, Memories별 화면과 동작 |
| `styles/base.css`, `styles/layout.css`, `styles/pages.css`, `design.css` | 기본 스타일, 레이아웃, 페이지별 스타일, 공통 테마와 최종 조정 순으로 적용 |
| `hero.js`, `motion.js` | 방패 애니메이션, 스크롤 효과와 홈 내비게이션 |

새 페이지를 추가할 때는 `index.html`에서 `app.js`보다 먼저 해당 파일을 로드하고 `app.js`의 `pages`에 화면 생성 함수와 필요한 경우 초기화 함수를 등록합니다.

## 원본 자료 및 초기 검토 기록

아래 기록은 최초 이관 당시의 자료입니다. 현재 구성과 수치는 `content.js`를 기준으로 확인하세요.

Content was imported from the lab's existing public site on September 14, 2026:
https://sites.google.com/view/safe-ai-lab/home

The first draft contains 10 people, 8 projects (3 ongoing, 5 completed), 46 publications, 7 courses, and 13 memory albums. Current status, dates and affiliations follow the original site; this is not an independent verification of every entry.

- Original `Ph.D. Candidates` were provisionally placed under `M.S-Ph.D combined`, as requested. Please confirm degree tracks.
- Original undergraduate students were provisionally placed under `Intern`. Please confirm appointments.
- Alumni emails and photos were not listed; these fields are left empty.
- Korean domestic paper titles were translated into English and marked `English translation`. These are draft translations, not verified official English titles.
- Publication groups use International / Domestic because the source did not identify selected publications.
- Project titles were shortened for readability; dates, statuses and available role information follow the source.
- Education and core academic appointments were transferred. Other professional activities and awards are not included in this first draft.
- Memory captions were translated and lightly expanded from the original captions. Please review dates and conference names.
- The incorrect home banner has been cleared. Set `home.bannerImage` to your chosen image before publishing.
- Project source: https://sites.google.com/view/safe-ai-lab/projects
- Professor: https://sites.google.com/view/safe-ai-lab/people/professor
- Members: https://sites.google.com/view/safe-ai-lab/people/members
- Publications: https://sites.google.com/view/safe-ai-lab/publications
- Courses: https://sites.google.com/view/safe-ai-lab/lectures
- Memories: https://sites.google.com/view/safe-ai-lab/people/memories
