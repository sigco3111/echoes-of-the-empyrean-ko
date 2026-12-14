# 천궁의 잔향 | Echoes of the Empyrean 한국어판

날개를 잃은 성기사 리시아가 운해에 떠 있는 여섯 개의 섬을 누비는 3D 액션 RPG입니다. PC 브라우저에서 동작하는 싱글 플레이 프로토타입으로, 원작은 OpenAI의 GPT-6.3 Astra로 제작되었습니다.

[플레이](https://sigco3111.github.io/echoes-of-the-empyrean-ko/)

## 이 저장소 안내

[Azuretier/echoes-of-the-empyrean](https://github.com/Azuretier/echoes-of-the-empyrean)의 한국어 비공식 번역판입니다. 원작은 코드와 자산에 일괄적인 제3자 재사용 라이선스를 두지 않았다고 명시하므로, 원작자 허락 없이 번역·공개한 판입니다. 원작자가 내리라고 하면 내립니다.

UI, 퀘스트, 스토리, 아이템, 편지, 적 이름까지 게임 내 일본어 텍스트를 전부 한국어로 옮겼고, 원작 커밋 기록 위에 한국어화 커밋을 더했습니다. 자동 테스트(`npm test`) 24/24 통과, 전체 퀘스트 시뮬레이션(`npm run test:routes`) 엔딩 도달을 확인했습니다. 원작 문서는 [README.ja.md](README.ja.md)와 [PLAY.md](PLAY.md), [ASSET_LICENSES.md](ASSET_LICENSES.md)를 참고하세요.

## 손으로 돌려 보기

Node.js 22.12 이상과 npm이 필요합니다. 일반 실행에 API 키나 Python, 추가 애셋 다운로드는 필요 없습니다.

```sh
git clone https://github.com/sigco3111/echoes-of-the-empyrean-ko.git
cd echoes-of-the-empyrean-ko
npm ci
npm run dev
```

[개발 서버](http://127.0.0.1:5173/)를 엽니다. WebGL 2가 켜진 PC용 Chrome 또는 Edge와 키보드, 마우스를 권장합니다.

## 조작

이동 **WASD** · 시점 **마우스** · 질주 **Shift 길게** · 점프/활공 **Space** · 비행 전환 **F** · 상승/하강 **Space / X** · 일반 공격 **왼쪽 클릭** · 방어 **오른쪽 클릭** · 록온 **Tab** · 스킬 **Q / E / R** · 별이슬 **G** · 장비 **I** · 별지도 **N** · 별옷 **C** · 메뉴 **Esc**

원작: [Azuretier/echoes-of-the-empyrean](https://github.com/Azuretier/echoes-of-the-empyrean) · 소재와 이용 조건: [ASSET_LICENSES.md](ASSET_LICENSES.md)
