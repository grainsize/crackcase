# 재료 탐정 — 스팀 무료 체험판 (1화)

## 구성
- `build_demo.py` — 웹 1화(`../ch1.html`)와 그림·모델·글꼴을 모아 **인터넷 없이 도는 앱 폴더**(`app/web`)를 만든다.
  - three.js와 Noto Serif KR 글꼴을 안에 넣는다.
  - 사건 목록과 2화 링크를 빼고 "체험판은 여기까지" 안내를 넣는다.
- `main.js`, `package.json` — Electron 실행기.
  - `app://` 주소로 게임 파일을 연다.
  - F11은 전체 화면, Ctrl+Q는 끝내기.
  - 바깥 링크는 기본 브라우저로 연다.
- `store_assets/` — 스팀 상점·라이브러리 그림.
  - 크기별 파일은 `cap.html?l=wide|small|tall|hero|logo|bgpage`로 다시 그릴 수 있다.

## 빌드
```bash
mkdir demo && cd demo && npm init -y && npm i -D electron@33 @electron/packager @fontsource/noto-serif-kr
DEMO_DIR=$PWD THREE=/path/to/three.min.js python3 ../steam/build_demo.py   # three.js r128
cp ../steam/main.js ../steam/package.json app/
npx @electron/packager app MaterialDetective --platform=win32 --arch=x64 --out=dist --asar --overwrite
```
결과: `dist/MaterialDetective-win32-x64/MaterialDetective.exe`. 스팀 덱은 Proton으로 Windows 빌드를 실행한다.

## 스팀 그림 규격 (Steamworks 문서 기준)

| 파일 | 크기 |
|---|---|
| header_capsule | 920×430 |
| small_capsule | 462×174 |
| main_capsule | 1232×706 |
| vertical_capsule | 748×896 |
| library_capsule | 600×900 |
| library_header | 920×430 |
| library_hero | 3840×1240 (글자 없음) |
| library_logo | 1280×720 (투명 배경) |
| page_background | 1438×810 |

스크린샷은 1920×1080 이상 실제 플레이 화면으로 5장 이상 필요하다.

## 스팀에 올리는 순서
1. 본편 앱을 만들고, 그 아래 **Demo 앱**을 만든다. 체험판은 본편 앱에 딸린 별도 앱이다.
2. Demo 앱의 Depot을 만들고 SteamPipe(steamcmd)로 `MaterialDetective-win32-x64` 폴더를 올린다.
   - 실행 파일은 `MaterialDetective.exe`로 지정한다.
3. 상점 페이지에 그림과 설명을 넣고 심사를 요청한다.
   - 본편 '출시 예정' 페이지가 먼저 공개되어 있어야 체험판이 그 페이지에 붙는다.
