# 차승희 박사 웹사이트 (신규 프로젝트)

정적 웹사이트(HTML5 / CSS3 / JavaScript). GitHub Pages에 그대로 배포 가능한 구조입니다.

## 구조
- `index.html` : 전체 마크업 (섹션별 주석으로 구분)
- `css/style.css` : 스타일 (색상은 `:root` 변수로 관리)
- `js/main.js` : 슬라이드, 드롭다운/모바일 메뉴, 스크롤 애니메이션, 폼 검증
- `images/profile.jpg` : 기존 홈페이지(seunghui.com)의 프로필 이미지

## 로컬 실행
1. `index.html`을 더블클릭하거나 VS Code Live Server로 열기
2. 또는 `cd seunghui-website; python -m http.server 8000` 후 http://localhost:8000 접속

## 콘텐츠 수정
- 강의 분야/활동/연구 카드는 `index.html`의 `<article class="card ...">` 블록을 복사해 추가
- 저서·논문은 `#research` 섹션에 카드 추가 (현재는 확인된 정보가 없어 미게재)

## 문의 폼
기존 홈페이지와 동일하게 `https://formsubmit.co/seunghui@ynu.ac.kr`로 POST 합니다.
성공 메시지를 임의로 표시하지 않으며, FormSubmit의 이메일 최초 인증이 필요할 수 있습니다.
정적 사이트 특성상 로컬(file://)에서는 전송 동작이 보장되지 않습니다.
