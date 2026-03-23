# GitHub Pages Upload Guide

이 폴더는 GitHub Pages 업로드용 별도 배포본입니다.

업로드할 파일:

- `index.html`
- `script.js`
- `styles.css`
- `.nojekyll`

주의:

- 현재 사이트는 정적 페이지이므로 화면은 배포되지만,
- 관리자 글쓰기/댓글 데이터는 브라우저 `localStorage`에 저장됩니다.
- 즉, 다른 사람과 공용으로 같은 글/댓글 데이터를 쓰는 구조는 아닙니다.

권장 저장소 이름:

- 아무 이름이나 가능
- 예: `guraband-home`

배포 주소 예시:

- `https://깃허브아이디.github.io/저장소명/`

업로드 후 Pages 설정:

1. GitHub 저장소 생성
2. 이 폴더 안 파일만 업로드
3. 저장소 `Settings`
4. 왼쪽 `Pages`
5. `Build and deployment`
6. `Source`를 `Deploy from a branch`로 선택
7. Branch를 `main` / `/ (root)`로 선택
8. `Save`

몇 분 후 공개 주소가 생성됩니다.
