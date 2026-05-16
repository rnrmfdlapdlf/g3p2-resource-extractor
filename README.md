# G3P2 Resource Extractor HTML

단일 HTML 파일로 실제 게임 폴더의 리소스를 추출한다.

- BGR/OBS 이미지는 PNG로 변환한다.
- TXR/TLC/CHR 기반 텍스트와 캐릭터-리소스 매핑 CSV를 만든다.
- 사운드/동영상은 변환하지 않고 원본 바이트 그대로 저장하되 실제 포맷 확장자로 이름을 바꾼다.
  - `Snd/*.snd`의 RIFF/WAVE 데이터는 `Sound/Snd/*.wav`
  - `BGM/*.bgm`의 Bink 데이터는 `Sound/BGM/*.bik`
  - `Mov/*.mov`의 Bink 데이터는 `Video/Mov/*.bik`
- IDX/PAK에 들어 있는 리소스도 같은 규칙으로 풀며, 같은 경로의 loose 파일이 있으면 loose 파일을 우선한다.

## Build

```
npm run build
```

빌드 결과:

```text
dist/g3p2-resource-extractor.html
```

## Use

1. `g3p2-resource-extractor.html`을 브라우저에서 연다.
2. 게임 설치 폴더를 선택한다.
3. `추출 ZIP 만들기`를 누른다.
4. 생성된 ZIP을 내려받는다.
