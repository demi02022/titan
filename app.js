const QUIZZES = {
  maria: {
    name: "월 마리아",
    resultPrefix: "입문 코스",
    questionCount: 10,
    questions: [
      {
        prompt: "인류가 처음 거인의 침공으로 무너졌다고 여긴 최외곽 성벽은 무엇인가?",
        options: ["월 마리아", "월 로제", "월 시나", "지하 예배당"],
        answer: "월 마리아",
        explanation: "이야기의 시작은 월 마리아 붕괴입니다.",
      },
      {
        prompt: "에렌, 미카사, 아르민이 함께 수료한 기수는?",
        options: ["57기 조사병단", "104기 훈련병단", "1기 헌병단", "12기 주둔병단"],
        answer: "104기 훈련병단",
        explanation: "세 사람은 104기 훈련병단 동기입니다.",
      },
      {
        prompt: "조사병단 망토의 상징 이름은 무엇인가?",
        options: ["자유의 날개", "장미의 창", "왕의 열쇠", "붉은 망치"],
        answer: "자유의 날개",
        explanation: "자유의 날개는 벽 밖을 향한 의지를 상징합니다.",
      },
      {
        prompt: "초대형 거인이 처음 벽을 파괴한 지역은 어디인가?",
        options: ["시간시나 구", "트로스트 구", "우토가르드 성", "리베리오 수용구"],
        answer: "시간시나 구",
        explanation: "첫 붕괴는 시간시나 구 외문에서 시작됩니다.",
      },
      {
        prompt: "여성형 거인의 정체로 밝혀지는 인물은 누구인가?",
        options: ["애니 레온하트", "한지 조에", "사샤 블라우스", "히스토리아 레이스"],
        answer: "애니 레온하트",
        explanation: "여성형 거인의 정체는 애니 레온하트입니다.",
      },
      {
        prompt: "'인류 최강의 병사'라고 불리는 인물은 누구인가?",
        options: ["리바이", "장 키르슈타인", "코니 스프링거", "플록 포르스터"],
        answer: "리바이",
        explanation: "리바이는 작품 내내 인류 최강의 병사로 불립니다.",
      },
      {
        prompt: "에렌이 거인으로 변할 수 있다는 사실이 처음 크게 드러난 전투 지역은 어디인가?",
        options: ["트로스트 구", "시간시나 구", "지하 예배당", "벽교회 본부"],
        answer: "트로스트 구",
        explanation: "트로스트 구 전투에서 에렌의 변신 능력이 본격적으로 드러납니다.",
      },
      {
        prompt: "미카사가 가장 강한 집착과 보호 본능을 보이는 대상은 누구인가?",
        options: ["에렌 예거", "리바이", "아르민", "한지"],
        answer: "에렌 예거",
        explanation: "미카사의 감정 중심에는 늘 에렌이 있습니다.",
      },
      {
        prompt: "104기 훈련병단 출신으로 '고기'를 특히 좋아하는 인물은 누구인가?",
        options: ["사샤 블라우스", "애니 레온하트", "유미르", "페트라"],
        answer: "사샤 블라우스",
        explanation: "사샤는 음식, 특히 고기와 감자 관련 장면으로 유명합니다.",
      },
      {
        prompt: "에렌의 집 지하실 열쇠를 끝까지 지니고 있던 사람은 누구인가?",
        options: ["에렌 예거", "아르민 알레르토", "그리샤 예거", "리바이"],
        answer: "에렌 예거",
        explanation: "그리샤가 남긴 지하실 열쇠는 에렌이 목에 걸고 다녔습니다.",
      },
      {
        prompt: "에렌의 어머니 이름은?",
        options: ["카를라 예거", "다이나 프리츠", "프리다 레이스", "쿠셸 아커만"],
        answer: "카를라 예거",
        explanation: "에렌의 어머니는 카를라 예거입니다.",
      },
      {
        prompt: "미카사가 어릴 때 에렌에게 받은 것은?",
        options: ["칼", "편지", "스카프", "훈련병 배지"],
        answer: "스카프",
        explanation: "에렌이 미카사에게 둘러준 붉은 스카프는 두 사람 관계의 상징처럼 남습니다.",
      },
      {
        prompt: "104기 훈련병단 수석 졸업자는?",
        options: ["에렌 예거", "애니 레온하트", "장 키르슈타인", "미카사 아커만"],
        answer: "미카사 아커만",
        explanation: "104기 수석은 압도적인 실력을 보인 미카사 아커만입니다.",
      },
      {
        prompt: "에렌의 아버지 직업은?",
        options: ["병사", "의사", "상인", "헌병"],
        answer: "의사",
        explanation: "그리샤 예거는 벽 안에서 의사로 활동했습니다.",
      },
      {
        prompt: "조사병단의 단장으로 에렌 입단 당시 활동한 인물은?",
        options: ["키스 샤딕", "한지 조에", "리바이", "에르빈 스미스"],
        answer: "에르빈 스미스",
        explanation: "에렌이 조사병단에 들어갈 당시 단장은 에르빈 스미스였습니다.",
      },
      {
        prompt: "훈련병 시절 에렌에게 격투술을 가르쳐준 인물은?",
        options: ["미카사 아커만", "리바이", "애니 레온하트", "장 키르슈타인"],
        answer: "애니 레온하트",
        explanation: "애니는 에렌에게 실전적인 격투술을 알려준 인물입니다.",
      },
      {
        prompt: "트로스트 구 전투에서 에렌이 거인화해서 한 일은?",
        options: ["초대형 거인을 쓰러뜨렸다", "아르민을 거인에게서 구했다", "바위로 벽의 구멍을 막았다", "베르톨트를 추격했다"],
        answer: "바위로 벽의 구멍을 막았다",
        explanation: "트로스트 구 전투의 핵심은 에렌이 바위를 들어 벽의 구멍을 막은 장면입니다.",
      },
      {
        prompt: "사샤 블라우스의 고향 마을 이름은?",
        options: ["라가코 마을", "다우퍼 마을", "버호른 마을", "티알 마을"],
        answer: "티알 마을",
        explanation: "이 문제 세트에서는 사샤의 고향을 티알 마을로 다루고 있습니다.",
      },
      {
        prompt: "장 키르슈타인이 훈련병 시절 원래 목표했던 병단은?",
        options: ["주둔병단", "헌병단", "조사병단", "왕의 친위대"],
        answer: "헌병단",
        explanation: "장은 처음엔 안전한 내지 생활을 위해 헌병단 입단을 목표로 했습니다.",
      },
      {
        prompt: "코니 스프링거의 고향 마을 이름은?",
        options: ["티알 마을", "시간시나 구", "다우퍼 마을", "라가코 마을"],
        answer: "라가코 마을",
        explanation: "코니의 고향은 이후 큰 비극의 현장이 되는 라가코 마을입니다.",
      },
    ],
  },
  rose: {
    name: "월 로제",
    resultPrefix: "중급 코스",
    questionCount: 10,
    questions: [
      {
        prompt: "갑옷 거인의 정체는 누구인가?",
        options: ["라이너 브라운", "포르코 갈리아드", "마르셀 갈리아드", "케니 아커만"],
        answer: "라이너 브라운",
        explanation: "라이너는 마레의 전사이자 갑옷 거인의 계승자입니다.",
      },
      {
        prompt: "초대형 거인의 정체는 누구인가?",
        options: ["베르톨트 후버", "지크 예거", "팔코 그라이스", "오니안코폰"],
        answer: "베르톨트 후버",
        explanation: "초대형 거인의 계승자는 베르톨트 후버입니다.",
      },
      {
        prompt: "히스토리아가 훈련병 시절 사용한 이름은 무엇인가?",
        options: ["크리스타 렌즈", "프리다 레이스", "카를라 예거", "유미르 프리츠"],
        answer: "크리스타 렌즈",
        explanation: "히스토리아는 크리스타 렌즈라는 이름으로 생활했습니다.",
      },
      {
        prompt: "에르빈 스미스의 마지막 돌격이 향했던 대상은 누구인가?",
        options: ["짐승 거인", "여성형 거인", "전퇴의 거인", "차력 거인"],
        answer: "짐승 거인",
        explanation: "리바이에게 틈을 만들기 위한 돌격이었습니다.",
      },
      {
        prompt: "한지가 포획해 연구하던 두 거인의 이름 조합으로 맞는 것은?",
        options: ["소니와 빈", "니파와 겔가", "프록과 하네스", "그리샤와 크루거"],
        answer: "소니와 빈",
        explanation: "한지는 소니와 빈을 통해 거인 생태를 연구했습니다.",
      },
      {
        prompt: "벽 안에서 숨겨져 있던 실제 왕가의 성씨는 무엇인가?",
        options: ["레이스", "예거", "프리츠", "스미스"],
        answer: "레이스",
        explanation: "벽 안 실제 왕가는 레이스 가문입니다.",
      },
      {
        prompt: "짐승 거인의 정체는 누구인가?",
        options: ["지크 예거", "토마 크세이버", "니콜로", "플록 포르스터"],
        answer: "지크 예거",
        explanation: "짐승 거인의 계승자는 지크 예거입니다.",
      },
      {
        prompt: "유미르가 히스토리아에게 특히 집착하며 지키려 했던 이유와 가장 가까운 것은?",
        options: ["히스토리아를 자유롭게 살게 하고 싶어서", "왕가를 없애고 싶어서", "조사병단을 배신하려고", "에렌을 유인하려고"],
        answer: "히스토리아를 자유롭게 살게 하고 싶어서",
        explanation: "유미르는 히스토리아가 가면 없이 살아가길 바랐습니다.",
      },
      {
        prompt: "케니 아커만이 속했던 조직은 어디에 가까운가?",
        options: ["중앙 헌병", "주둔병단", "조사병단", "마레 해군"],
        answer: "중앙 헌병",
        explanation: "케니는 중앙 헌병 소속으로 움직였습니다.",
      },
      {
        prompt: "리바이가 주사 하나를 누구에게 쓸지 끝까지 고민했던 두 인물 조합은?",
        options: ["아르민과 에르빈", "장과 코니", "에렌과 미카사", "한지와 리바이"],
        answer: "아르민과 에르빈",
        explanation: "세럼 선택은 작품의 가장 큰 갈림길 중 하나였습니다.",
      },
    ],
  },
  sina: {
    name: "월 시나",
    resultPrefix: "심화 코스",
    questionCount: 10,
    questions: [
      {
        prompt: "에렌이 마레에서 부상병으로 숨어 지낼 때 사용한 가명은 무엇인가?",
        options: ["크루거", "그리샤", "케니", "타이버"],
        answer: "크루거",
        explanation: "에렌은 엘런 크루거라는 이름으로 잠입했습니다.",
      },
      {
        prompt: "시조 거인의 힘을 안정적으로 끌어내기 위한 핵심 조건은 무엇인가?",
        options: ["왕가 혈통과 접촉한다", "입체기동 장치를 장착한다", "거인 주사를 두 번 맞는다", "리바이의 허가를 받는다"],
        answer: "왕가 혈통과 접촉한다",
        explanation: "시조 거인의 힘은 왕가 혈통과의 접촉이 중요합니다.",
      },
      {
        prompt: "포르코 갈리아드 다음으로 턱 거인을 계승한 인물은 누구인가?",
        options: ["팔코 그라이스", "가비 브라운", "피크 핑거", "애니 레온하트"],
        answer: "팔코 그라이스",
        explanation: "팔코는 최종 국면에서 턱 거인을 계승합니다.",
      },
      {
        prompt: "전퇴의 거인을 계승하고 있던 인물은 누구인가?",
        options: ["라라 타이버", "빌리 타이버", "피크 핑거", "옐레나"],
        answer: "라라 타이버",
        explanation: "전퇴의 거인 계승자는 라라 타이버였습니다.",
      },
      {
        prompt: "땅울림 저지전에서 아르민이 변신한 거인은 무엇인가?",
        options: ["초대형 거인", "진격의 거인", "여성형 거인", "짐승 거인"],
        answer: "초대형 거인",
        explanation: "아르민은 초대형 거인의 힘으로 전세를 뒤집습니다.",
      },
      {
        prompt: "진격의 거인의 고유 특성으로 가장 알맞은 것은 무엇인가?",
        options: ["미래 계승자의 기억에 닿을 수 있다", "금강화로 무기를 만든다", "무지성 거인을 즉시 지배한다", "다른 거인의 힘을 봉인한다"],
        answer: "미래 계승자의 기억에 닿을 수 있다",
        explanation: "진격의 거인은 시간 구조에 걸친 기억의 연결이 핵심입니다.",
      },
      {
        prompt: "차력 거인의 계승자는 누구인가?",
        options: ["피크 핑거", "가비 브라운", "애니 레온하트", "프리다 레이스"],
        answer: "피크 핑거",
        explanation: "차력 거인의 계승자는 피크 핑거입니다.",
      },
      {
        prompt: "가비가 공중비행선 안에서 총을 쏴 죽인 인물은 누구인가?",
        options: ["사샤 블라우스", "한지 조에", "옐레나", "피크 핑거"],
        answer: "사샤 블라우스",
        explanation: "사샤의 죽음은 파이널 시즌 초반의 큰 충격 장면입니다.",
      },
      {
        prompt: "에렌과 지크가 함께 들어간 길의 세계에서 모든 거인을 만들어 내던 존재는 누구인가?",
        options: ["유미르 프리츠", "히스토리아", "프리다 레이스", "라라 타이버"],
        answer: "유미르 프리츠",
        explanation: "길의 세계에서 모래로 거인을 빚던 존재는 유미르 프리츠입니다.",
      },
      {
        prompt: "애니 레온하트가 계승한 거인은 무엇인가?",
        options: ["여성형 거인", "전퇴의 거인", "차력 거인", "시조 거인"],
        answer: "여성형 거인",
        explanation: "애니는 여성형 거인의 계승자입니다.",
      },
      {
        prompt: "마르셀이 포르코 대신 라이너를 갑옷 거인 계승자로 밀어넣은 방법은?",
        options: [
          "마레 심사관에게 뇌물을 씀",
          "포르코의 훈련 성적을 위조함",
          "포르코의 평판을 깎아내리고 라이너를 추켜세움",
          "포르코에게 일부러 지도록 훈련 중 실수를 유도함",
        ],
        answer: "포르코의 평판을 깎아내리고 라이너를 추켜세움",
        explanation: "마르셀은 포르코를 보호하려고 평가를 흔들고 라이너를 더 적합한 후보처럼 보이게 만들었습니다.",
      },
      {
        prompt: "에렌이 그리샤로 하여금 프리츠 왕가를 학살하도록 만든 방식은?",
        options: [
          "진격의 거인 능력으로 그리샤의 몸을 직접 조종함",
          "미래의 기억을 그리샤에게 일방적으로 주입함",
          "시조의 거인 공간에서 그리샤 옆에 나타나 직접 등을 떠밀었음",
          "아르민처럼 그리샤를 설득하는 편지를 남겨뒀음",
        ],
        answer: "시조의 거인 공간에서 그리샤 옆에 나타나 직접 등을 떠밀었음",
        explanation: "에렌은 길의 세계에서 그리샤를 압박해 레이스 가문 학살을 실행하게 만들었습니다.",
      },
      {
        prompt: "지크의 척수 액으로 거인화가 발동되는 정확한 조건은?",
        options: [
          "지크가 척수 액 투여 후 24시간 내에 포효하면 발동",
          "척수 액을 섭취한 엘디아인이 지크의 포효를 들으면 발동",
          "지크가 직접 해당 엘디아인과 접촉한 후 포효하면 발동",
          "척수 액 투여 후 보름달이 뜨는 날 자동 발동",
        ],
        answer: "척수 액을 섭취한 엘디아인이 지크의 포효를 들으면 발동",
        explanation: "지크의 척수 액은 섭취 이후 그의 포효가 신호가 되어 거인화를 촉발합니다.",
      },
      {
        prompt: "유미르(104기)가 순수 거인 상태로 방황한 기간은?",
        options: ["13년", "40년", "60년", "80년 이상"],
        answer: "60년",
        explanation: "유미르는 약 60년 동안 순수 거인으로 떠돌다가 마르셀을 먹고 인간성을 되찾았습니다.",
      },
      {
        prompt: "카를 프리츠 왕의 맹세가 시조의 거인에 건 봉인의 내용은?",
        options: [
          "엘디아인끼리 싸우면 능력이 소멸됨",
          "왕가 혈통이 아닌 자가 사용하면 폭주함",
          "전쟁을 포기하겠다는 서약으로 외부 공격에 능력을 쓰지 못하게 됨",
          "시조의 거인은 13년에 한 번만 발동 가능함",
        ],
        answer: "전쟁을 포기하겠다는 서약으로 외부 공격에 능력을 쓰지 못하게 됨",
        explanation: "부전의 맹세는 왕가 혈통 계승자가 시조의 힘을 전쟁에 쓰지 못하게 묶어 둔 제약입니다.",
      },
      {
        prompt: "포르코가 팔코에게 자진해서 턱 거인을 계승시킨 직접적인 이유는?",
        options: [
          "팔코가 자신보다 강하다고 판단해서",
          "무지성 거인에게 능력을 빼앗기지 않으려고",
          "라이너의 부탁을 들어주기 위해",
          "부상으로 인해 더 이상 거인화가 불가능해서",
        ],
        answer: "무지성 거인에게 능력을 빼앗기지 않으려고",
        explanation: "포르코는 전장에서 턱 거인의 힘이 다른 무지성 거인에게 넘어가는 상황을 막으려 했습니다.",
      },
      {
        prompt: "에렌이 시조의 거인을 처음 발동시킨 계기는?",
        options: [
          "지크와 처음으로 접촉했을 때",
          "히스토리아의 손을 잡았을 때 우연히",
          "다이나 프리츠가 된 거인과 접촉했을 때",
          "거인화한 로드 레이스의 척추에 손이 닿으면서",
        ],
        answer: "다이나 프리츠가 된 거인과 접촉했을 때",
        explanation: "에렌이 다이나 프리츠가 된 거인과 접촉했을 때 처음으로 시조의 거인 힘이 발동했습니다.",
      },
      {
        prompt: "케니 아커만이 리바이에게 마지막으로 남긴 것은?",
        options: [
          "아커만 일족의 비밀이 담긴 편지",
          "거인화 혈청 한 병",
          "왕정의 비리를 담은 문서",
          "지하도시 생존자 명단",
        ],
        answer: "거인화 혈청 한 병",
        explanation: "케니는 죽기 직전 리바이에게 거인화 혈청을 건네며 마지막 선택지를 남겼습니다.",
      },
      {
        prompt: "엘디아 복권파가 그리샤를 조직에 끌어들이게 된 결정적 사건은?",
        options: [
          "그리샤가 마레 군인을 폭행한 사건",
          "그리샤가 금지 구역에서 엘디아 역사서를 배포한 사건",
          "여동생 파리아가 군견에게 죽임당한 사건",
          "그리샤의 아버지가 마레에 의해 처형된 사건",
        ],
        answer: "여동생 파리아가 군견에게 죽임당한 사건",
        explanation: "파이의 죽음은 그리샤가 마레 체제에 깊은 분노를 품고 복권파에 합류하는 계기가 됩니다.",
      },
      {
        prompt: '시조의 거인 내부 정신 공간 "길"에 대한 설명으로 틀린 것은?',
        options: [
          "모든 엘디아인의 생명이 이어지는 공간이다",
          "이 공간에서는 시간이 자유롭게 흐른다",
          "에렌과 지크가 이곳에서 만나 능력을 활성화했다",
          "길에 들어가려면 반드시 왕가 혈통과 신체 접촉이 필요하다",
        ],
        answer: "길에 들어가려면 반드시 왕가 혈통과 신체 접촉이 필요하다",
        explanation: "길은 시조의 힘과 깊게 연결된 정신 공간이며, 문제에서처럼 접근 조건을 신체 접촉 하나로만 한정할 수는 없습니다.",
      },
    ],
  },
};

const SHARED_QUESTIONS = [
  {
    prompt: "그리샤 예거가 엘디아 복권파에 가담하게 된 직접적인 계기는?",
    options: [
      "아버지가 마레에 의해 처형당해서",
      "여동생 파리아가 군견에게 죽임당하는 것을 목격해서",
      "마레 학교에서 차별을 받아서",
      "엘디아 복권파 요원에게 납치당해서",
    ],
    answer: "여동생 파리아가 군견에게 죽임당하는 것을 목격해서",
    explanation: "파리아의 죽음은 그리샤가 마레 체제에 분노하며 복권파에 합류하는 직접적 계기가 됩니다.",
  },
  {
    prompt: "왕가 혈통이 없는 에렌이 시조의 거인 힘을 자유롭게 쓰지 못했던 가장 큰 이유는?",
    options: [
      "유미르 프리츠가 능력에 봉인을 걸어서",
      "카를 프리츠의 부전의 맹세가 모든 계승자에게 동일하게 걸려서",
      "시조의 거인의 완전한 행사에는 왕가 혈통 조건이 필요해서",
      "9개 거인의 힘이 균형을 맞추기 때문에",
    ],
    answer: "시조의 거인의 완전한 행사에는 왕가 혈통 조건이 필요해서",
    explanation: "시조의 거인 힘은 왕가 혈통과 깊게 연결돼 있어, 에렌은 왕가 혈통과의 접촉이 있어야 힘을 끌어낼 수 있었습니다.",
  },
  {
    prompt: "마르셀이 라이너를 갑옷 거인 계승자로 밀어넣은 진짜 이유는?",
    options: [
      "라이너가 실력이 더 뛰어나서",
      "동생 포르코를 13년 저주로부터 보호하기 위해",
      "마레 사령부의 지시를 따라서",
      "포르코가 스스로 포기했기 때문에",
    ],
    answer: "동생 포르코를 13년 저주로부터 보호하기 위해",
    explanation: "마르셀은 동생 포르코를 지키기 위해 라이너가 선택되도록 상황을 몰아갔습니다.",
  },
  {
    prompt: "유미르(104기)가 턱 거인을 얻게 된 과정으로 올바른 것은?",
    options: [
      "마레 전사대로부터 강제로 계승받음",
      "순수 거인화된 뒤 약 60년을 떠돌다 마르셀을 먹고 계승",
      "포르코 갈리아드에게서 직접 계승",
      "히스토리아의 요청으로 자진 계승",
    ],
    answer: "순수 거인화된 뒤 약 60년을 떠돌다 마르셀을 먹고 계승",
    explanation: "유미르는 순수 거인으로 오랜 시간을 보낸 뒤 마르셀을 먹으며 턱 거인 힘을 얻게 됩니다.",
  },
  {
    prompt: "에렌이 그리샤로 하여금 프리츠 왕가를 학살하도록 만든 방식은?",
    options: [
      "진격의 거인으로 그리샤 몸을 직접 조종",
      "미래 기억을 그리샤에게 강제로 주입",
      "길의 세계에서 과거의 그리샤 옆에 나타나 등을 떠밀었음",
      "편지를 통해 설득",
    ],
    answer: "길의 세계에서 과거의 그리샤 옆에 나타나 등을 떠밀었음",
    explanation: "에렌은 길의 세계에서 그리샤를 압박해 레이스 가문 학살을 실행하게 만듭니다.",
  },
  {
    prompt: "포르코 갈리아르가 팔코에게 스스로 턱 거인을 계승시킨 이유는?",
    options: [
      "팔코가 더 강하다고 판단해서",
      "무지성 거인에게 능력을 빼앗기지 않으려고",
      "부상으로 더 이상 거인화가 불가능해서",
      "라이너의 부탁으로",
    ],
    answer: "무지성 거인에게 능력을 빼앗기지 않으려고",
    explanation: "포르코는 턱 거인의 힘이 다른 무지성 거인에게 넘어가는 상황을 막으려 했습니다.",
  },
  {
    prompt: "지크의 척수 액으로 거인화가 발동되는 정확한 조건은?",
    options: [
      "척수 액 투여 후 보름 안에 지크가 포효하면 발동",
      "지크가 해당 인물과 직접 접촉한 후 포효해야 발동",
      "척수 액을 섭취한 엘디아인이 지크의 포효를 들으면 발동",
      "투여 직후 극도의 스트레스 상황에서 자동 발동",
    ],
    answer: "척수 액을 섭취한 엘디아인이 지크의 포효를 들으면 발동",
    explanation: "지크의 척수 액은 섭취만으로 끝나지 않고, 그의 포효가 신호가 되어 거인화를 촉발합니다.",
  },
  {
    prompt: "케니 아커만이 리바이에게 마지막으로 남긴 것은?",
    options: [
      "아커만 일족 비밀이 담긴 편지",
      "거인화 혈청 한 병",
      "왕정 비리 문서",
      "지하도시 생존자 명단",
    ],
    answer: "거인화 혈청 한 병",
    explanation: "케니는 죽기 직전 리바이에게 거인화 혈청 한 병을 남겼습니다.",
  },
  {
    prompt: "카를 프리츠 왕이 파라디섬으로 이주한 이유로 가장 가까운 것은?",
    options: [
      "마레에 패배해 도망쳤기 때문에",
      "전쟁을 끝내고 벽 안의 짧은 평화를 택했기 때문에",
      "엘디아 복권파를 피하기 위해",
      "시조의 거인을 즉시 폐기하기 위해",
    ],
    answer: "전쟁을 끝내고 벽 안의 짧은 평화를 택했기 때문에",
    explanation: "카를 프리츠는 전쟁을 포기하고, 벽 안에서 짧은 평화를 누리겠다는 선택을 했습니다.",
  },
  {
    prompt: "에렌이 시조의 거인 힘을 처음으로 발동시킨 계기는?",
    options: [
      "지크와 처음 접촉했을 때",
      "히스토리아의 손을 잡았을 때",
      "다이나 프리츠가 된 거인과 접촉했을 때",
      "로드 레이스의 척추에 손이 닿았을 때",
    ],
    answer: "다이나 프리츠가 된 거인과 접촉했을 때",
    explanation: "에렌은 다이나 프리츠가 된 거인과 접촉했을 때 처음으로 시조의 거인 힘을 발동시켰습니다.",
  },
  {
    prompt: "에르빈 스미스가 어릴 때부터 집착했던 의문은 무엇이었는가?",
    options: [
      "거인의 기원",
      '아버지가 말한 "벽 밖의 인류가 사실 살아있다"는 가능성',
      "왕가의 비밀",
      "시조 거인의 위치",
    ],
    answer: '아버지가 말한 "벽 밖의 인류가 사실 살아있다"는 가능성',
    explanation: "에르빈은 아버지의 가설을 계기로 벽 바깥 세계의 진실에 집착하게 됩니다.",
  },
  {
    prompt: "애니 레온하트가 수정체에서 깨어난 시점으로 가장 가까운 것은?",
    options: [
      "히스토리아 즉위 직후",
      "마레 침공 직전",
      "에렌의 땅울림 선언 이후 경질화가 풀리기 시작한 때",
      "지크가 파라디섬에 도착했을 때",
    ],
    answer: "에렌의 땅울림 선언 이후 경질화가 풀리기 시작한 때",
    explanation: "에렌이 모든 경질화를 해제하면서 애니도 수정체에서 깨어나게 됩니다.",
  },
  {
    prompt: "지크 예거가 리바이에게 제압된 뒤 탈출한 방법은?",
    options: [
      "동료의 구출",
      "즉시 거인화",
      "몸속에 박힌 뇌창을 스스로 폭발시킴",
      "마차를 훔쳐 도주",
    ],
    answer: "몸속에 박힌 뇌창을 스스로 폭발시킴",
    explanation: "지크는 자신에게 박힌 뇌창을 폭발시켜 리바이의 감시에서 벗어났습니다.",
  },
  {
    prompt: "빌리 타이버가 레벨리오 연설에서 선언한 내용은?",
    options: [
      "마레와 파라디섬의 평화 협정",
      "에렌 예거를 세계의 적으로 규정하고 파라디섬에 대한 전쟁을 호소",
      "엘디아인 전원 사면",
      "시조 거인 반환 요구",
    ],
    answer: "에렌 예거를 세계의 적으로 규정하고 파라디섬에 대한 전쟁을 호소",
    explanation: "빌리 타이버는 세계 앞에서 에렌과 파라디섬을 적으로 선언하며 전쟁 분위기를 끌어올렸습니다.",
  },
  {
    prompt: "그리샤 예거가 시조 거인을 빼앗은 대상은 누구인가?",
    options: ["로드 레이스", "프리다 레이스", "히스토리아 레이스", "우리 레이스"],
    answer: "프리다 레이스",
    explanation: "그리샤는 레이스 가문의 프리다 레이스를 먹고 시조 거인의 힘을 빼앗았습니다.",
  },
  {
    prompt: "케니 아커만이 마지막까지 추구했던 목표로 가장 가까운 것은?",
    options: [
      "왕이 되는 것",
      "리바이를 죽이는 것",
      "거인 힘을 얻어 더 큰 권력과 집착의 대상에 닿는 것",
      "아커만 일족의 복권",
    ],
    answer: "거인 힘을 얻어 더 큰 권력과 집착의 대상에 닿는 것",
    explanation: '케니는 "사람은 누구나 무언가에 취해 있다"며 자신 역시 더 큰 힘에 닿고 싶었다는 속내를 드러냅니다.',
  },
  {
    prompt: "그리샤 예거의 첫 번째 아내이자 엘디아 복권파 동료는 누구인가?",
    options: ["다이나 프리츠", "카를라 예거", "쿠셸 아커만", "프리다 레이스"],
    answer: "다이나 프리츠",
    explanation: "다이나 프리츠는 왕가 혈통 출신이자 그리샤의 첫 번째 아내였습니다.",
  },
  {
    prompt: '조사병단 창설 이후 스스로 "병사를 가장 많이 죽인 단장"이라 자책한 인물은?',
    options: ["에르빈 스미스", "키스 샤디스", "한지 조에", "리바이"],
    answer: "키스 샤디스",
    explanation: "키스 샤디스는 자신의 무력감과 책임을 그렇게 표현하며 단장직에서 물러났습니다.",
  },
  {
    prompt: "플록 포르스터가 처음 본격적으로 등장한 전투는?",
    options: ["트로스트 구역 탈환전", "여성형 거인 추격전", "시간시나 구역 탈환 작전", "왕도 쿠데타"],
    answer: "시간시나 구역 탈환 작전",
    explanation: "플록은 시간시나 탈환전에서 에르빈의 마지막 돌격에 참여한 신병으로 처음 강하게 인상을 남깁니다.",
  },
  {
    prompt: "길의 세계에서 지크가 원한 계획과 에렌이 실제 실행한 계획의 차이는?",
    options: [
      "지크는 파라디섬 방어, 에렌은 마레 침공을 원했다",
      "지크는 엘디아인 안락사 계획, 에렌은 땅울림 실행을 택했다",
      "지크는 시조 거인 폐기, 에렌은 계승 지속을 원했다",
      "차이 없음. 둘의 목표는 같았다",
    ],
    answer: "지크는 엘디아인 안락사 계획, 에렌은 땅울림 실행을 택했다",
    explanation: "지크는 엘디아인의 출산을 막는 안락사 계획을, 에렌은 땅울림을 통한 강제적 해결을 택했습니다.",
  },
];

const MAX_WRONG_COUNT = 5;

const difficultyButtons = Array.from(document.querySelectorAll(".difficulty-option"));
const idlePanel = document.getElementById("idle-panel");
const quizPanel = document.getElementById("quiz-panel");
const resultPanel = document.getElementById("result-panel");

const modeLabel = document.getElementById("mode-label");
const progressLabel = document.getElementById("progress-label");
const wrongLabel = document.getElementById("wrong-label");
const scoreLabel = document.getElementById("score-label");
const progressBar = document.getElementById("progress-bar");
const chaseScene = document.getElementById("chase-scene");
const scoutRunner = document.getElementById("scout-runner");
const titanChaser = document.getElementById("titan-chaser");
const questionText = document.getElementById("question-text");
const options = document.getElementById("options");
const feedbackVisual = document.getElementById("feedback-visual");
const feedback = document.getElementById("feedback");

const resultTitle = document.getElementById("result-title");
const resultCopy = document.getElementById("result-copy");
const resultScore = document.getElementById("result-score");
const resultPercent = document.getElementById("result-percent");
const resultVisual = document.getElementById("result-visual");
const shareResultButton = document.getElementById("share-result-button");
const shareStatus = document.getElementById("share-status");
const screenFx = document.getElementById("screen-fx");

const state = {
  mode: null,
  questions: [],
  index: 0,
  score: 0,
  wrongCount: 0,
  locked: false,
  nextTimer: null,
  effectTimer: null,
  sharePayload: null,
};

function shuffle(list) {
  const copied = [...list];

  for (let index = copied.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copied[index], copied[swapIndex]] = [copied[swapIndex], copied[index]];
  }

  return copied;
}

function dedupeQuestions(list) {
  const seen = new Set();

  return list.filter((question) => {
    if (seen.has(question.prompt)) {
      return false;
    }

    seen.add(question.prompt);
    return true;
  });
}

function clearNextTimer() {
  if (state.nextTimer) {
    window.clearTimeout(state.nextTimer);
    state.nextTimer = null;
  }
}

function clearEffectTimer() {
  if (state.effectTimer) {
    window.clearTimeout(state.effectTimer);
    state.effectTimer = null;
  }
}

function getWrongCount(answeredCount = state.index) {
  return Math.max(answeredCount - state.score, 0);
}

function pulseElementClass(element, className, duration = 620) {
  if (!element) {
    return;
  }

  element.classList.remove(className);
  element.offsetWidth;
  element.classList.add(className);
  window.setTimeout(() => {
    element.classList.remove(className);
  }, duration);
}

function prepareQuestions(modeKey) {
  const quiz = QUIZZES[modeKey];
  const mergedQuestions = dedupeQuestions([...quiz.questions, ...SHARED_QUESTIONS]);
  const count = Math.min(quiz.questionCount ?? mergedQuestions.length, mergedQuestions.length);

  return shuffle(mergedQuestions).slice(0, count).map((question) => ({
    ...question,
    options: shuffle(question.options),
  }));
}

function setActiveMode(modeKey) {
  difficultyButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === modeKey);
  });
}

function showScreen(screen) {
  idlePanel.classList.toggle("is-hidden", screen !== "idle");
  quizPanel.classList.toggle("is-hidden", screen !== "quiz");
  resultPanel.classList.toggle("is-hidden", screen !== "result");
}

function setShareStatus(message = "", tone = "") {
  shareStatus.textContent = message;
  shareStatus.className = tone ? `share-status is-${tone}` : "share-status";
}

function updateChaseScene(answeredCount = state.index) {
  const total = Math.max(state.questions.length, 1);
  state.wrongCount = getWrongCount(answeredCount);
  const progressRatio = Math.min(answeredCount / total, 1);
  const dangerRatio = Math.min(state.wrongCount / MAX_WRONG_COUNT, 1);

  progressBar.style.width = `${progressRatio * 100}%`;

  if (chaseScene) {
    chaseScene.style.setProperty("--progress-ratio", progressRatio.toFixed(3));
    chaseScene.style.setProperty("--danger-ratio", dangerRatio.toFixed(3));
  }

  if (wrongLabel) {
    wrongLabel.textContent = `오답 ${state.wrongCount} / ${MAX_WRONG_COUNT}`;
  }
}

function resetChaseMotion() {
  quizPanel.classList.remove("is-shaken");
  progressBar.classList.remove("is-glowing", "is-wrong-glow");
  scoutRunner?.classList.remove("is-boosting");
  titanChaser?.classList.remove("is-approaching");
}

function playChaseMotion(correct) {
  resetChaseMotion();

  if (correct) {
    pulseElementClass(progressBar, "is-glowing", 620);
    pulseElementClass(scoutRunner, "is-boosting", 560);
    return;
  }

  pulseElementClass(progressBar, "is-wrong-glow", 620);
  pulseElementClass(titanChaser, "is-approaching", 620);
  pulseElementClass(quizPanel, "is-shaken", 420);
}

function resetScreenEffect() {
  clearEffectTimer();

  if (screenFx) {
    screenFx.className = "screen-fx";
  }
}

function playScreenEffect(correct) {
  if (!screenFx) {
    return;
  }

  resetScreenEffect();
  screenFx.offsetWidth;
  screenFx.classList.add("is-active", correct ? "is-correct" : "is-wrong");
  state.effectTimer = window.setTimeout(() => {
    screenFx.className = "screen-fx";
    state.effectTimer = null;
  }, 920);
}

async function copyShareText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Fall back to the legacy copy path below.
    }
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  helper.style.pointerEvents = "none";
  helper.style.left = "-9999px";
  document.body.append(helper);
  helper.select();
  helper.setSelectionRange(0, helper.value.length);

  const copied = document.execCommand("copy");
  helper.remove();
  return copied;
}

async function handleShareResult() {
  if (!state.sharePayload) {
    setShareStatus("먼저 퀴즈를 끝내고 결과를 만들어주세요.", "error");
    return;
  }

  setShareStatus("");

  if (navigator.share) {
    try {
      await navigator.share(state.sharePayload);
      setShareStatus("공유 창을 열었습니다.", "success");
      return;
    } catch (error) {
      if (error?.name === "AbortError") {
        setShareStatus("공유가 취소되었습니다.");
        return;
      }
    }
  }

  const copied = await copyShareText(state.sharePayload.text);

  if (copied) {
    setShareStatus("공유 문구를 복사했습니다. 원하는 곳에 붙여넣어 공유하세요.", "success");
    return;
  }

  window.location.href = `mailto:?subject=${encodeURIComponent(state.sharePayload.title)}&body=${encodeURIComponent(state.sharePayload.text)}`;
  setShareStatus("공유 창을 열 수 없어 메일 작성 화면으로 연결했습니다.", "success");
}

function alignQuestionIntoView() {
  const questionTop = questionText.getBoundingClientRect().top;
  const lowerThreshold = window.innerHeight * 0.18;
  const upperThreshold = window.innerHeight * 0.46;

  if (questionTop < lowerThreshold || questionTop > upperThreshold) {
    questionText.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function startQuiz(modeKey) {
  clearNextTimer();
  resetScreenEffect();
  resetChaseMotion();
  setActiveMode(modeKey);

  state.mode = modeKey;
  state.questions = prepareQuestions(modeKey);
  state.index = 0;
  state.score = 0;
  state.wrongCount = getWrongCount(0);
  state.locked = false;
  state.sharePayload = null;

  showScreen("quiz");
  setShareStatus("");
  updateChaseScene(0);
  renderQuestion();
  questionText.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderQuestion() {
  const question = state.questions[state.index];

  state.locked = false;
  resetChaseMotion();
  state.wrongCount = getWrongCount(state.index);
  modeLabel.textContent = QUIZZES[state.mode].name;
  progressLabel.textContent = `${state.index + 1} / ${state.questions.length}`;
  scoreLabel.textContent = `${state.score}점`;
  updateChaseScene(state.index);
  questionText.textContent = question.prompt;
  feedbackVisual.className = "feedback-visual";
  feedbackVisual.style.backgroundImage = "";
  feedback.textContent = state.wrongCount === MAX_WRONG_COUNT - 1
    ? "위험합니다. 거인이 거의 따라잡았습니다. 다음 문제는 신중하게 고르세요."
    : "정답을 고르면 자동으로 다음 문제로 넘어갑니다.";
  feedback.className = "feedback";
  options.innerHTML = "";

  // iOS Safari 렌더링 버그 방지: 빈 상태를 강제로 한 프레임 그린 후 버튼 생성
  const fragment = document.createDocumentFragment();

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    const badge = document.createElement("span");
    const text = document.createElement("span");

    button.type = "button";
    button.setAttribute("class", "option-button");
    button.removeAttribute("disabled");
    button.dataset.option = option;
    button.addEventListener("click", () => handleAnswer(option));

    badge.className = "option-index";
    badge.textContent = String.fromCharCode(65 + index);

    text.className = "option-copy";
    text.textContent = option;

    button.append(badge, text);
    fragment.append(button);
  });

  requestAnimationFrame(() => {
    options.append(fragment);
  });
}

function handleAnswer(selectedOption) {
  if (state.locked) {
    return;
  }

  const question = state.questions[state.index];
  const correct = selectedOption === question.answer;
  const answeredCount = state.index + 1;

  state.locked = true;

  if (correct) {
    state.score += 1;
  }

  state.wrongCount = getWrongCount(answeredCount);
  scoreLabel.textContent = `${state.score}점`;
  updateChaseScene(answeredCount);

  Array.from(options.querySelectorAll(".option-button")).forEach((button) => {
    const isAnswer = button.dataset.option === question.answer;
    const isSelected = button.dataset.option === selectedOption;

    button.disabled = true;

    if (isAnswer) {
      button.classList.add("is-correct");
    } else if (isSelected) {
      button.classList.add("is-wrong");
    } else {
      button.classList.add("is-muted");
    }
  });

  if (!correct && state.wrongCount === MAX_WRONG_COUNT - 1) {
    feedback.textContent = `오답 · 위험합니다. 거인이 거의 따라잡았습니다. ${question.explanation}`;
  } else {
    feedback.textContent = `${correct ? "정답" : "오답"} · ${question.explanation}`;
  }
  feedback.className = `feedback ${correct ? "is-correct" : "is-wrong"}`;
  feedbackVisual.className = `feedback-visual ${correct ? "is-correct" : "is-wrong"}`;
  feedbackVisual.style.backgroundImage = `url("assets/${correct ? "feedback-correct.png" : "feedback-wrong.png"}?v=3")`;
  playScreenEffect(correct);
  playChaseMotion(correct);

  if (state.wrongCount >= MAX_WRONG_COUNT) {
    clearNextTimer();
    state.nextTimer = window.setTimeout(() => {
      endQuiz("caught");
    }, 1100);
    return;
  }

  clearNextTimer();
  state.nextTimer = window.setTimeout(() => {
    if (state.index === state.questions.length - 1) {
      endQuiz(state.score === state.questions.length ? "perfect" : "normal");
      return;
    }

    state.index += 1;
    renderQuestion();
    alignQuestionIntoView();
  }, 1400);
}

function getResultText(percent) {
  if (percent === 100) {
    return {
      title: "조사병단 지휘급",
      copy: "거의 완벽합니다. 설정을 아주 탄탄하게 기억하고 있어요.",
    };
  }

  if (percent >= 80) {
    return {
      title: "조사병단 정예",
      copy: "핵심 전개를 잘 기억하고 있습니다. 조금만 더 다듬으면 만점권입니다.",
    };
  }

  if (percent >= 60) {
    return {
      title: "104기 수료",
      copy: "기본 기억은 좋습니다. 다시 한 번 풀면 훨씬 올라갈 수 있어요.",
    };
  }

  return {
    title: "재훈련 필요",
    copy: "처음부터 다시 훑어보면 금방 감을 되찾을 수 있습니다.",
  };
}

function getResultBackground(outcome, fallbackImage) {
  if (outcome === "caught") {
    return 'url("./assets/result-titan-catch.png?v=5")';
  }

  if (outcome === "perfect") {
    return 'url("./assets/result-scout-win.png?v=5")';
  }

  return `url("./assets/${fallbackImage}")`;
}

function endQuiz(outcome = "normal") {
  const total = state.questions.length;
  const percent = Math.round((state.score / total) * 100);
  const baseMeta = getResultText(percent);
  const shareLines = ["진격의 거인 퀴즈 결과"];
  let title = baseMeta.title;
  let copy = `${QUIZZES[state.mode].resultPrefix}에서 ${state.score}문제를 맞혔습니다. ${baseMeta.copy}`;
  let resultImage = "result-scout-win.png";
  let statsPrimary = `${state.score} / ${total}`;
  let statsSecondary = `${percent}%`;

  if (outcome === "caught") {
    title = "거인에게 잡아먹혔습니다";
    copy = "오답이 5개가 되어 조사병단이 거인에게 따라잡혔습니다.";
    resultImage = "result-titan-catch.png";
    statsPrimary = `${state.score} / ${total} 정답`;
    statsSecondary = `오답 ${state.wrongCount} / ${MAX_WRONG_COUNT}`;
  } else if (outcome === "perfect") {
    title = "조사병단 승리";
    copy = "조사병단이 거인을 토벌했습니다!";
    resultImage = "result-scout-win.png";
    statsPrimary = `${state.score} / ${total} 정답`;
    statsSecondary = "완벽 승리";
  }

  shareLines.push(`${QUIZZES[state.mode].name} · ${title}`);
  shareLines.push(`정답 ${state.score} / ${total} · 오답 ${state.wrongCount} / ${MAX_WRONG_COUNT}`);

  resultPanel.classList.remove("is-caught", "is-perfect", "is-normal");
  resultPanel.classList.add(
    outcome === "caught" ? "is-caught" : outcome === "perfect" ? "is-perfect" : "is-normal",
  );

  resultTitle.textContent = title;
  resultCopy.textContent = outcome === "caught" || outcome === "perfect" ? "" : copy;
  resultCopy.hidden = outcome === "caught" || outcome === "perfect";
  resultScore.textContent = statsPrimary;
  resultPercent.textContent = statsSecondary;
  resultVisual.style.backgroundImage = getResultBackground(outcome, resultImage);
  resultVisual.style.backgroundSize = "cover";
  resultVisual.style.backgroundPosition = "center";
  setShareStatus("");
  resetScreenEffect();
  resetChaseMotion();

  if (window.location.protocol !== "file:") {
    shareLines.push(window.location.href);
  }

  state.sharePayload = {
    title: "진격의 거인 퀴즈 결과",
    text: shareLines.join("\n"),
  };

  showScreen("result");
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

difficultyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    startQuiz(button.dataset.mode);
  });
});

shareResultButton.addEventListener("click", () => {
  void handleShareResult();
});

document.addEventListener("keydown", (event) => {
  if (quizPanel.classList.contains("is-hidden") || state.locked) {
    return;
  }

  if (!["1", "2", "3", "4"].includes(event.key)) {
    return;
  }

  const target = options.querySelectorAll(".option-button")[Number(event.key) - 1];

  if (target) {
    target.click();
  }
});
