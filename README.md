# MOVIE PICK

영화 4편을 둘러보고, 제목과 장르로 검색하고, 찜과 리뷰를 남길 수 있습니다.

## 실행 방법

프로젝트 루트에서 터미널을 2개 엽니다.

**터미널 1 · Python 서버**

```bash
python3 -m http.server 8000 --bind ::1 --directory server
```

[영화 JSON](http://[::1]:8000/api/movies.json)을 열면 서버 응답을 확인할 수 있습니다.

**터미널 2 · 프론트엔드**

```bash
npm ci
npm run dev
```

`npm ci`는 의존성을 처음 설치할 때 실행합니다. [MOVIE PICK](http://localhost:5173)을 열면 Vite가 `/api/movies.json` 요청을 Python 서버로 전달합니다. 서버를 다시 실행한 뒤 화면의 **다시 시도** 버튼으로 데이터를 새로 불러올 수 있습니다.

## 빌드 확인

```bash
npm run build
```

찜 목록은 같은 브라우저에서 새로고침해도 유지됩니다. 새로 작성한 리뷰는 페이지를 열어 둔 동안 반영됩니다. 평점은 5점 만점입니다.

기존 포스터 JPG를 `public/images/`의 원래 파일명으로 넣으면 화면에 표시됩니다. 이미지 경로는 `server/api/movies.json`의 `poster` 항목에서 확인할 수 있습니다.
