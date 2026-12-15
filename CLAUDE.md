# ruach-site (ruach316.com)

- 정적 사이트(HTML·CSS). GitHub Pages가 `main`에서 배포한다. 작업은 `dev`.
- **배포 허락**(사용자 2026-12-02 "main에 병합해. 앞으로 물어보지말고 그냥 너가 병합해"): 이 저장소는 고친 뒤 묻지 않고
  `dev` 커밋·푸시 → `main` 병합·푸시까지 한다(전역 "main은 출시 때만" 규칙의 예외).
  `git checkout main && git pull --ff-only origin main && git merge --no-edit dev && git push origin main && git checkout dev`
- 앱 패널은 sticky로 겹친다. 화면보다 긴 패널은 `index.html` 스크립트가 top을 음수로 맞춘다. 패널 내용을 늘리면 낮은 화면(1280×700)에서 끝까지 보이는지 확인한다.
- 사용자 지시 원문: `docs/user-directions.md`. 새 권을 내면 시리즈 페이지(`ruach-popupbook/index.html` 두 언어)·홈 단추 권 수·사이트맵을 함께 고친다.
