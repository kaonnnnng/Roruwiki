/* RoruWiki 모드 데이터 — 자동 생성 (wiki_data.zip 기준, 2026-12-14 모드 폴더로 갱신).
   Roru.modTree: 분류 계층 (대분류 > 중분류 > 소분류). 모드의 cat 값은 맨 아래 단계(소분류) id 입니다.
   분류(cat)나 이름은 직접 고쳐도 됩니다. */
Roru.modTree = [
 {
  "id": "content",
  "name": "콘텐츠 추가",
  "desc": "새 아이템, 몹, 시스템을 더하는 모드",
  "children": [
   {
    "id": "g_player",
    "name": "플레이어 능력",
    "children": [
     {
      "id": "origin",
      "name": "오리진",
      "desc": "종족을 골라 고유 능력을 얻는 시스템"
     },
     {
      "id": "magic",
      "name": "마법",
      "desc": "주문서와 마법 장비"
     }
    ]
   },
   {
    "id": "g_gear",
    "name": "장비·전투",
    "children": [
     {
      "id": "weapon",
      "name": "무기·도구",
      "desc": "새 무기와 도구, 도구 제작"
     },
     {
      "id": "armor",
      "name": "방어구·장신구",
      "desc": "방어구, 방패, 장신구"
     },
     {
      "id": "combatsys",
      "name": "전투 시스템",
      "desc": "공격 방식, 회피, 능력치"
     }
    ]
   },
   {
    "id": "g_mobs",
    "name": "몹·보스",
    "children": [
     {
      "id": "mobs",
      "name": "몹",
      "desc": "새로운 동물과 적, 바닐라 몹 변형"
     },
     {
      "id": "boss",
      "name": "보스",
      "desc": "보스와 강력한 적"
     }
    ]
   },
   {
    "id": "g_tech",
    "name": "기술·저장",
    "children": [
     {
      "id": "machine",
      "name": "기계·자동화",
      "desc": "기계 장치와 자동화"
     },
     {
      "id": "storage",
      "name": "저장",
      "desc": "상자, 저장 시스템, 가방"
     }
    ]
   },
   {
    "id": "g_farm",
    "name": "농사·요리·동물",
    "children": [
     {
      "id": "cooking",
      "name": "요리",
      "desc": "Farmer's Delight와 요리 애드온"
     },
     {
      "id": "fishing",
      "name": "낚시",
      "desc": "낚시 개편과 새 물고기"
     },
     {
      "id": "livestock",
      "name": "가축·펫",
      "desc": "가축 관리, 펫 길들이기"
     }
    ]
   },
   {
    "id": "g_build",
    "name": "건축·생활",
    "children": [
     {
      "id": "deco",
      "name": "장식·가구",
      "desc": "가구, 장식 블록, 건축 재료"
     },
     {
      "id": "life",
      "name": "생활",
      "desc": "카메라·사진 같은 생활 콘텐츠"
     }
    ]
   },
   {
    "id": "g_travel",
    "name": "이동·탐험",
    "children": [
     {
      "id": "vehicle",
      "name": "탈것",
      "desc": "비행기, 배"
     },
     {
      "id": "navigation",
      "name": "길찾기·이동",
      "desc": "순간이동, 나침반, 지도"
     }
    ]
   }
  ]
 },
 {
  "id": "world",
  "name": "월드 생성",
  "desc": "새 차원과 지형",
  "children": [
   {
    "id": "dimension",
    "name": "새 차원",
    "desc": "포털로 가는 새로운 차원"
   },
   {
    "id": "terrain",
    "name": "지형·바이옴",
    "desc": "오버월드·네더·엔드·지하의 지형과 바이옴"
   }
  ]
 },
 {
  "id": "structures",
  "name": "구조물 추가",
  "desc": "탐험할 장소를 더하는 모드",
  "children": [
   {
    "id": "dungeon",
    "name": "던전",
    "desc": "전투와 보상이 있는 던전"
   },
   {
    "id": "village",
    "name": "마을·건물",
    "desc": "마을, 여관, 소규모 건물"
   },
   {
    "id": "dimstruct",
    "name": "차원 구조물",
    "desc": "네더·엔드·하늘의 구조물"
   },
   {
    "id": "vanillastruct",
    "name": "바닐라 구조물 개편",
    "desc": "기존 구조물을 크게 다시 만든 모드"
   }
  ]
 },
 {
  "id": "multiplay",
  "name": "멀티플레이",
  "desc": "함께 플레이하기 위한 모드",
  "children": [
   {
    "id": "comm",
    "name": "소통",
    "desc": "음성 채팅, 한글 채팅, 상태 표시"
   },
   {
    "id": "claim",
    "name": "영역·협동",
    "desc": "땅 보호, 개인별 전리품"
   },
   {
    "id": "quest",
    "name": "의뢰·거래",
    "desc": "의뢰 게시판, 주민 거래"
   }
  ]
 },
 {
  "id": "convenience",
  "name": "편의·UI",
  "desc": "정보 표시와 조작 개선",
  "children": [
   {
    "id": "info",
    "name": "정보 표시",
    "desc": "레시피 검색, 블록 정보, 툴팁"
   },
   {
    "id": "inventory",
    "name": "인벤토리·조작",
    "desc": "인벤토리 정리, 조작 개선"
   },
   {
    "id": "gameplay",
    "name": "게임플레이 편의",
    "desc": "벌목, 시체 보관 등"
   }
  ]
 },
 {
  "id": "tech",
  "name": "그래픽·성능",
  "desc": "화면 연출과 최적화",
  "children": [
   {
    "id": "visual",
    "name": "그래픽·연출",
    "desc": "셰이더, 조명, 애니메이션"
   },
   {
    "id": "perf",
    "name": "성능·서버",
    "desc": "최적화와 서버 관리"
   }
  ]
 },
 {
  "id": "lib",
  "name": "라이브러리",
  "desc": "다른 모드가 필요로 하는 기반 모드 (직접 다룰 일 없음)"
 }
];
Roru.mods = [
 {"id": "skinlayers3d", "name": "3d-Skin-Layers", "cat": "visual", "jar": "skinlayers3d-forge-1.12.0-mc1.20.1.jar", "url": "https://modrinth.com/mod/3dskinlayers", "desc": "스킨 겉옷층 입체 표시"},
 {"id": "additional_attributes", "name": "Additional Attributes", "cat": "combatsys", "jar": "additional_attributes-1.20.1-1.3.6-all.jar", "url": "", "desc": "채굴·낚시 등 능력치 추가"},
 {"id": "adorn", "name": "Adorn", "cat": "deco", "jar": "Adorn-5.0.1+1.20.1-forge.jar", "url": "", "desc": "의자·테이블 등 가구"},
 {"id": "aetherdelight", "name": "Aether Delight", "cat": "cooking", "jar": "aether_delight_1.0.0_forge_1.20.1.jar", "url": "https://www.curseforge.com/members/nocubeyt/projects", "desc": "에테르 재료 요리"},
 {"id": "alexscaves", "name": "Alex's Caves", "cat": "terrain", "jar": "alexscaves-2.0.2.jar", "url": "", "desc": "희귀 지하 동굴 바이옴"},
 {"id": "alexsmobs", "name": "Alex's Mobs", "cat": "mobs", "jar": "alexsmobs-1.22.9.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/alexs-mobs", "desc": "현실·판타지 동물 대량 추가"},
 {"id": "amendments", "name": "Amendments", "cat": "deco", "jar": "amendments-1.20-2.2.6.jar", "url": "", "desc": "바닐라 블록 개선"},
 {"id": "animal_feeding_trough", "name": "Animal Feeding Trough", "cat": "livestock", "jar": "animal_feeding_trough-1.1.0+1.20.1-forge.jar", "url": "", "desc": "여물통으로 가축 자동 먹이"},
 {"id": "attributeslib", "name": "Apothic Attributes", "cat": "combatsys", "jar": "ApothicAttributes-1.20.1-1.3.7.jar", "url": "", "desc": "능력치 시스템 확장"},
 {"id": "appleskin", "name": "AppleSkin", "cat": "info", "jar": "appleskin-forge-mc1.20.1-2.5.1.jar", "url": "https://github.com/squeek502/AppleSkin", "desc": "허기·포화도 표시"},
 {"id": "aquaculture", "name": "Aquaculture 2", "cat": "fishing", "jar": "Aquaculture-1.20.1-2.5.7.jar", "url": "https://minecraft.curseforge.com/projects/aquaculture", "desc": "낚시 개편, 물고기·낚싯대 추가"},
 {"id": "aquaculturedelight", "name": "Aquaculture Delight", "cat": "cooking", "jar": "aquaculturedelight-1.1.1-forge-1.20.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/aquaculture-delight", "desc": "Aquaculture 물고기 요리"},
 {"id": "architectury", "name": "Architectury", "cat": "lib", "jar": "architectury-9.2.14-forge.jar", "url": "", "desc": "멀티로더 라이브러리"},
 {"id": "artifacts", "name": "Artifacts", "cat": "armor", "jar": "artifacts-forge-9.5.20.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/artifacts", "desc": "던전에서 얻는 강력한 장신구"},
 {"id": "balm", "name": "Balm", "cat": "lib", "jar": "balm-forge-1.20.1-7.3.44.jar", "url": "https://mods.twelveiterations.com/", "desc": "Blay 모드 라이브러리"},
 {"id": "bclib", "name": "BCLib", "cat": "lib", "jar": "bclib-20.0.24.jar", "url": "https://modrinth.com/mod/bclib", "desc": "BetterEnd 라이브러리"},
 {"id": "betteradvancements", "name": "Better Advancements", "cat": "info", "jar": "BetterAdvancements-Forge-1.20.1-0.6.0.73.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/better-advancements", "desc": "발전과제 화면 개선"},
 {"id": "bettercombat", "name": "Better Combat", "cat": "combatsys", "jar": "bettercombat-forge-1.9.0+1.20.1.jar", "url": "", "desc": "던전스식 근접 연속 공격"},
 {"id": "betterend", "name": "Better End", "cat": "terrain", "jar": "better-end-20.0.23.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/betterend", "desc": "엔드 바이옴·몹·식물 추가"},
 {"id": "mr_blossom_blade", "name": "Blossom Blade", "cat": "weapon", "jar": "blossom.jar", "url": "https://modrinth.com/datapack/blossom-blade", "desc": "벚꽃 테마 성검 추가"},
 {"id": "bookshelf", "name": "Bookshelf", "cat": "lib", "jar": "Bookshelf-Forge-1.20.1-20.2.15.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/bookshelf", "desc": "Darkhax 모드 라이브러리"},
 {"id": "bountiful", "name": "Bountiful", "cat": "quest", "jar": "Bountiful-6.0.4+1.20.1-forge.jar", "url": "", "desc": "의뢰 게시판 퀘스트"},
 {"id": "caelus", "name": "Caelus API", "cat": "lib", "jar": "caelus-forge-3.2.0+1.20.1.jar", "url": "https://github.com/TheIllusiveC4/Caelus", "desc": "겉날개 비행 API"},
 {"id": "carryon", "name": "Carry On", "cat": "inventory", "jar": "carryon-forge-1.20.1-2.1.6.jar", "url": "https://tschipp.ch", "desc": "상자·블록 통째로 들기"},
 {"id": "chefsdelight", "name": "Chefs Delight", "cat": "cooking", "jar": "chefs-delight-1.0.5-forge-1.20.1.jar", "url": "", "desc": "요리사 주민 직업 추가"},
 {"id": "chunky", "name": "Chunky", "cat": "perf", "jar": "Chunky-1.3.146.jar", "url": "https://github.com/pop4959/Chunky", "desc": "청크 미리 생성(프리젠) 명령어"},
 {"id": "citadel", "name": "Citadel", "cat": "lib", "jar": "citadel-2.6.3-1.20.1.jar", "url": "https://github.com/Alex-the-666/Citadel", "desc": "Alex 모드 라이브러리"},
 {"id": "cloth_config", "name": "Cloth Config API", "cat": "lib", "jar": "cloth-config-11.1.165-forge.jar", "url": "", "desc": "설정 화면 라이브러리"},
 {"id": "clumps", "name": "Clumps", "cat": "perf", "jar": "Clumps-forge-1.20.1-12.0.0.4.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/clumps", "desc": "경험치 구슬 합치기"},
 {"id": "collective", "name": "Collective", "cat": "lib", "jar": "collective-1.20.1-9.11.jar", "url": "https://serilum.com/mod/collective", "desc": "Serilum 모드 라이브러리"},
 {"id": "combatroll", "name": "Combat Roll", "cat": "combatsys", "jar": "combatroll-forge-1.3.3+1.20.1.jar", "url": "", "desc": "구르기 회피 추가"},
 {"id": "connectorextras", "name": "Connector Extras", "cat": "lib", "jar": "ConnectorExtras-1.11.2+1.20.1.jar", "url": "https://github.com/Sinytra/ConnectorExtras", "desc": "Connector 연동 보조"},
 {"id": "controlling", "name": "Controlling", "cat": "inventory", "jar": "Controlling-forge-1.20.1-12.0.2.jar", "url": "https://minecraft.curseforge.com/projects/controlling", "desc": "키 설정 검색"},
 {"id": "coroutil", "name": "CoroUtil", "cat": "lib", "jar": "coroutil-forge-1.20.1-1.3.7.jar", "url": "", "desc": "Corosauce 모드 라이브러리"},
 {"id": "corpse", "name": "Corpse", "cat": "gameplay", "jar": "corpse-forge-1.20.1-1.0.23.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/corpse", "desc": "죽으면 아이템이 시체에 보관"},
 {"id": "craftingtweaks", "name": "Crafting Tweaks", "cat": "inventory", "jar": "craftingtweaks-forge-1.20.1-18.2.9.jar", "url": "https://mods.twelveiterations.com/minecraft/craftingtweaks", "desc": "제작대 정리 버튼"},
 {"id": "create", "name": "Create", "cat": "machine", "jar": "create-1.20.1-6.0.8.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/create", "desc": "톱니·축으로 움직이는 기계 자동화"},
 {"id": "cristellib", "name": "Cristel Lib", "cat": "lib", "jar": "cristellib-1.1.6-forge.jar", "url": "", "desc": "구조물 설정 라이브러리"},
 {"id": "cupboard", "name": "Cupboard", "cat": "lib", "jar": "cupboard-1.20.1-4.2.jar", "url": "", "desc": "유틸리티 라이브러리"},
 {"id": "curios", "name": "Curios API", "cat": "lib", "jar": "curios-forge-5.14.1+1.20.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/curios", "desc": "장신구 칸 API"},
 {"id": "darkmodeeverywhere", "name": "DarkModeEverywhere", "cat": "visual", "jar": "DarkModeEverywhere-1.20.1-1.2.4.jar", "url": "", "desc": "모드 화면 다크 모드"},
 {"id": "cavesanddepths", "name": "Deeper Caves", "cat": "terrain", "jar": "DeeperCaves-1.20.1-1.2.7.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/deeper-caves", "desc": "지하 블록·광석 확장"},
 {"id": "delightlib", "name": "Delight Lib", "cat": "lib", "jar": "delightlib-26.05.18-1.20-forge.jar", "url": "https://github.com/axperty/delightlib", "desc": "Delight 애드온 라이브러리"},
 {"id": "delightfulcreators", "name": "Delightful Creators", "cat": "cooking", "jar": "delightfulcreators-1.1.9.jar", "url": "", "desc": "Create로 요리 자동화"},
 {"id": "domesticationinnovation", "name": "Domestication Innovation", "cat": "livestock", "jar": "domesticationinnovation-1.7.2-1.20.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/domestication-innovation-fixed", "desc": "펫 명령·인챈트·부활 추가"},
 {"id": "dungeonnowloading", "name": "Dungeon Now Loading", "cat": "dungeon", "jar": "Dungeon Now Loading-forge-1.20.1-2.2.jar", "url": "", "desc": "미궁 던전과 혼돈 보스"},
 {"id": "dungeons_and_taverns", "name": "Dungeons and Taverns", "cat": "village", "jar": "dungeons-and-taverns-3.0.3.f[Forge].jar", "url": "https://modrinth.com/datapack/dungeons-and-taverns", "desc": "던전·여관 구조물"},
 {"id": "dungeons_enhanced", "name": "Dungeons Enhanced", "cat": "dungeon", "jar": "dungeons_enhanced-1.20.1-5.4.3.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/dungeonsenhanced", "desc": "다양한 던전 추가"},
 {"id": "dwarfs_tyranny", "name": "Dwarf's Tyranny", "cat": "dungeon", "jar": "dwarfs_tyranny-1.0.9-forge-1.20.1.jar", "url": "https://discord.gg/STtXPXJAjy", "desc": "드워프 마을·평판·지하 진행"},
 {"id": "e4mc", "name": "e4mc", "cat": "perf", "jar": "e4mc-forge-6.2.3.jar", "url": "https://modrinth.com/mod/e4mc", "desc": "LAN으로 열면 외부 친구도 접속할 주소 발급"},
 {"id": "easyanvils", "name": "Easy Anvils", "cat": "inventory", "jar": "EasyAnvils-v8.0.2-1.20.1-Forge.jar", "url": "https://github.com/Fuzss/easyanvils", "desc": "모루 개선"},
 {"id": "easymagic", "name": "Easy Magic", "cat": "inventory", "jar": "EasyMagic-v8.0.1-1.20.1-Forge.jar", "url": "https://github.com/Fuzss/easymagic", "desc": "마법부여대에 아이템이 남고, 선택지 다시 굴리기"},
 {"id": "elytraslot", "name": "Elytra Slot", "cat": "inventory", "jar": "elytraslot-forge-6.4.4+1.20.1.jar", "url": "", "desc": "겉날개 전용 칸"},
 {"id": "embeddium", "name": "Embeddium", "cat": "perf", "jar": "embeddium-0.3.31+mc1.20.1.jar", "url": "", "desc": "렌더링 최적화"},
 {"id": "enchdesc", "name": "Enchantment Descriptions", "cat": "info", "jar": "EnchantmentDescriptions-Forge-1.20.1-17.1.21.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/enchantment-descriptions", "desc": "인챈트 설명 표시"},
 {"id": "explorerscompass", "name": "Explorer's Compass", "cat": "navigation", "jar": "ExplorersCompass-1.20.1-1.4.0-forge.jar", "url": "https://github.com/MattCzyr/ExplorersCompass", "desc": "구조물 위치 찾기"},
 {"id": "explorify", "name": "Explorify", "cat": "village", "jar": "Explorify-v1.6.6.mod.jar", "url": "https://modrinth.com/datapack/explorify", "desc": "바닐라풍 소형 구조물"},
 {"id": "exposure", "name": "Exposure", "cat": "life", "jar": "exposure-forge-1.20.1-1.9.24.jar", "url": "", "desc": "카메라로 사진 촬영·인화"},
 {"id": "farmersdelight", "name": "Farmer's Delight", "cat": "cooking", "jar": "FarmersDelight-1.20.1-1.3.4.jar", "url": "https://github.com/vectorwing/FarmersDelight", "desc": "요리·농사 확장의 기본"},
 {"id": "farmers_structures", "name": "Farmer's Structures", "cat": "village", "jar": "FarmersStructures-1.0.4-1.20.jar", "url": "http://discord.gg/8SsB8ar", "desc": "농가 테마 구조물"},
 {"id": "farsight_view", "name": "Farsight", "cat": "visual", "jar": "farsight-1.20.1-5.8.jar", "url": "", "desc": "시야 거리 확장"},
 {"id": "fastleafdecay", "name": "Fast Leaf Decay", "cat": "gameplay", "jar": "FastLeafDecay-32.jar", "url": "", "desc": "잎 빨리 사라짐"},
 {"id": "ferritecore", "name": "Ferrite Core", "cat": "perf", "jar": "ferritecore-6.0.1-forge.jar", "url": "", "desc": "메모리 사용량 절감"},
 {"id": "fabric_api", "name": "Forgified Fabric API", "cat": "lib", "jar": "fabric-api-0.92.6+1.11.15+1.20.1.jar", "url": "", "desc": "Forge판 Fabric API"},
 {"id": "framework", "name": "Framework", "cat": "lib", "jar": "framework-forge-1.20.1-0.8.0.jar", "url": "https://mrcrayfish.com/mods?id=framework", "desc": "MrCrayfish 모드 라이브러리"},
 {"id": "friendsandfoes", "name": "Friends&Foes", "cat": "mobs", "jar": "friendsandfoes-forge-5.0.9-mc1.20.1.jar", "url": "https://github.com/Faboslav/friends-and-foes", "desc": "몹 투표 탈락 몹 추가"},
 {"id": "geckolib", "name": "GeckoLib", "cat": "lib", "jar": "geckolib-forge-1.20.1-4.8.6.jar", "url": "http://geckolib.com/", "desc": "애니메이션 엔진"},
 {"id": "gtbcs_spell_lib", "name": "GTBC's SpellLib", "cat": "lib", "jar": "gtbcs_spell_lib-3.3.0-1.20.1.jar", "url": "", "desc": "GTBC 주문 라이브러리"},
 {"id": "treechop", "name": "HT's TreeChop", "cat": "gameplay", "jar": "TreeChop-1.20.1-forge-0.19.0-fixed.jar", "url": "https://github.com/hammertater/treechop", "desc": "나무를 조금씩 베어 쓰러뜨림"},
 {"id": "iceberg", "name": "Iceberg", "cat": "lib", "jar": "Iceberg-1.20.1-forge-1.1.25.jar", "url": "https://anthonyhilyard.com/", "desc": "유틸리티 라이브러리"},
 {"id": "immersive_aircraft", "name": "Immersive Aircraft", "cat": "vehicle", "jar": "immersive_aircraft-1.5.0+1.20.1-forge.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/immersive-aircraft", "desc": "비행기·비행선 제작"},
 {"id": "immersive_armors", "name": "Immersive Armors", "cat": "armor", "jar": "immersive_armors-1.7.3-1.20.1-forge.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/ImmersiveArmors", "desc": "개성 있는 방어구 세트 추가"},
 {"id": "immersive_portals", "name": "Immersive Portals", "cat": "navigation", "jar": "immersive-portals-3.0.7-all.jar", "url": "https://qouteall.fun/immptl", "desc": "포털 너머가 보이는 연출"},
 {"id": "immersiveui", "name": "ImmersiveUI", "cat": "visual", "jar": "ImmersiveUI-FORGE-0.3.0.jar", "url": "", "desc": "UI 연출 효과"},
 {"id": "incendium", "name": "Incendium", "cat": "terrain", "jar": "Incendium_1.20.x_v5.3.5.jar", "url": "https://www.stardustlabs.net/", "desc": "네더 바이옴·구조물 개편"},
 {"id": "ingeniumapi", "name": "IngeniumAPI", "cat": "lib", "jar": "ingeniumapi-1.0.2-FORGE-MC-1.20.1.jar", "url": "", "desc": "Shippy Ships 라이브러리"},
 {"id": "integrated_api", "name": "Integrated API", "cat": "lib", "jar": "integrated_api-forge-1.20.1-1.10.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/integrated_api", "desc": "구조물 라이브러리"},
 {"id": "inventoryprofilesnext", "name": "Inventory Profiles Next", "cat": "inventory", "jar": "InventoryProfilesNext-forge-1.20-1.10.20.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/inventory-profiles-next", "desc": "인벤토리 자동 정리"},
 {"id": "ironchest", "name": "Iron Chests", "cat": "storage", "jar": "ironchest-1.20.1-14.4.4.jar", "url": "https://minecraft.curseforge.com/projects/iron-chests", "desc": "더 큰 상자와 업그레이드"},
 {"id": "irons_lib", "name": "Iron's Lib", "cat": "lib", "jar": "irons_lib-1.20.1-2.5.0.jar", "url": "", "desc": "Iron 모드 라이브러리"},
 {"id": "irons_spells_delight", "name": "Iron's Spell's Delight", "cat": "cooking", "jar": "irons_spells_delight-1.1.52.jar", "url": "", "desc": "마법 효과가 있는 요리"},
 {"id": "irons_spellbooks", "name": "Iron's Spells 'n Spellbooks", "cat": "magic", "jar": "irons_spellbooks-1.20.1-3.16.5.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/irons-spells-n-spellbooks", "desc": "주문서로 마법을 쓰는 RPG식 마법"},
 {"id": "jade", "name": "Jade", "cat": "info", "jar": "Jade-1.20.1-Forge-11.13.4.jar", "url": "https://minecraft.curseforge.com/projects/jade", "desc": "바라보는 블록 정보 표시"},
 {"id": "journeymap", "name": "Journeymap", "cat": "navigation", "jar": "journeymap-forge-1.20.1-6.0.9.jar", "url": "http://journeymap.info", "desc": "실시간 지도와 웨이포인트"},
 {"id": "jei", "name": "Just Enough Items", "cat": "info", "jar": "jei-1.20.1-forge-15.75.0.244.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/jei", "desc": "아이템·레시피 검색"},
 {"id": "jeresources", "name": "Just Enough Resources", "cat": "info", "jar": "JustEnoughResources-1.20.1-1.4.0.247.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/just-enough-resources-jer", "desc": "광석 분포·몹 드롭 표시"},
 {"id": "kambrik", "name": "Kambrik", "cat": "lib", "jar": "Kambrik-6.1.1+1.20.1-forge.jar", "url": "", "desc": "Kotlin 라이브러리"},
 {"id": "koreanpatch", "name": "Korean Patch", "cat": "comm", "jar": "koreanpatch-forge-1.9.6+mc1.20.1.jar", "url": "https://modrinth.com/mod/korean-chat-patch", "desc": "채팅·표지판 한글 입력 문제 해결"},
 {"id": "kotlinforforge", "name": "Kotlin for Forge", "cat": "lib", "jar": "kotlinforforge-4.13.0-all.jar", "url": "", "desc": "Kotlin 언어 지원 (Adorn, Bountiful 등에 필요)"},
 {"id": "cataclysm", "name": "L_Ender's Cataclysm", "cat": "boss", "jar": "L_Enders_Cataclysm-3.31.jar", "url": "", "desc": "고난도 보스와 던전"},
 {"id": "legendary_monsters", "name": "Legendary Monsters", "cat": "boss", "jar": "legendarymonsters-2.2.4 MC 1.20.1.jar", "url": "", "desc": "중후반 보스와 던전"},
 {"id": "legendarytooltips", "name": "Legendary Tooltips", "cat": "info", "jar": "LegendaryTooltips-1.20.1-forge-1.4.5.jar", "url": "https://anthonyhilyard.com/", "desc": "희귀 아이템 툴팁 꾸밈"},
 {"id": "libipn", "name": "libIPN", "cat": "lib", "jar": "libIPN-forge-1.20-4.0.2.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/inventory-profiles-next", "desc": "IPN 라이브러리"},
 {"id": "lionfishapi", "name": "LionfishAPI", "cat": "lib", "jar": "lionfishapi-3.0.jar", "url": "", "desc": "Cataclysm 계열 라이브러리"},
 {"id": "livingwind", "name": "Living Wind", "cat": "visual", "jar": "LivingWind-Forge-1.20.1-v1.5.1.jar", "url": "", "desc": "바람 연출"},
 {"id": "lootr", "name": "Lootr", "cat": "claim", "jar": "lootr-forge-1.20-0.7.36.95.jar", "url": "https://minecraft.curseforge.com/projects/lootr", "desc": "상자 전리품을 플레이어별로"},
 {"id": "magnumtorch", "name": "Magnum Torch", "cat": "gameplay", "jar": "MagnumTorch-v8.0.2-1.20.1-Forge.jar", "url": "https://github.com/Fuzss/magnumtorch", "desc": "넓은 범위의 몹 스폰을 막는 대형 횃불"},
 {"id": "mantle", "name": "Mantle", "cat": "lib", "jar": "Mantle-1.20.1-1.11.128.jar", "url": "https://slimeknights.github.io/projects/#mantle", "desc": "Tinkers 라이브러리"},
 {"id": "mezz_config", "name": "MezzConfig", "cat": "lib", "jar": "mezz_config-1.20.1-forge-0.7.6.jar", "url": "https://github.com/mezz/MezzConfig", "desc": "설정 라이브러리"},
 {"id": "dummmmmmy", "name": "MmmMmmMmmMmm (허수아비)", "cat": "gameplay", "jar": "dummmmmmy-1.20-2.0.12-forge.jar", "url": "", "desc": "피해량 측정용 허수아비"},
 {"id": "modernfix", "name": "ModernFix", "cat": "perf", "jar": "modernfix-forge-5.29.2-mc1.20.1.jar", "url": "https://modrinth.com/mod/modernfix", "desc": "로딩·메모리 최적화"},
 {"id": "mes", "name": "Moog's End Structures", "cat": "dimstruct", "jar": "MoogsEndStructures-universal-1.20-2.2.0.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/moogs-end-structures", "desc": "엔드 구조물"},
 {"id": "mns", "name": "Moog's Nether Structures", "cat": "dimstruct", "jar": "MoogsNetherStructures-universal-1.20-3.2.0.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/mns-moogs-nether-structures", "desc": "네더 구조물"},
 {"id": "mss", "name": "Moog's Soaring Structures", "cat": "dimstruct", "jar": "MoogsSoaringStructures-universal-1.20-2.3.0.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/mss-moogs-soaring-structures", "desc": "하늘에 떠 있는 구조물"},
 {"id": "moogs_structures", "name": "Moog's Structure Lib", "cat": "lib", "jar": "MoogsStructureLib-forge-1.20-4.1.2.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/moogs-structure-lib", "desc": "Moog 구조물 라이브러리"},
 {"id": "moonlight", "name": "Moonlight Library", "cat": "lib", "jar": "moonlight-1.20-2.16.41-forge.jar", "url": "", "desc": "MehVahdJukaar 모드 라이브러리"},
 {"id": "moredelight", "name": "More Delight", "cat": "cooking", "jar": "moredelight-26.05.20-1.20-forge.jar", "url": "", "desc": "Farmer's Delight 요리 추가"},
 {"id": "mousetweaks", "name": "Mouse Tweaks", "cat": "inventory", "jar": "MouseTweaks-forge-mc1.20.1-2.25.1.jar", "url": "https://minecraft.curseforge.com/projects/mouse-tweaks", "desc": "마우스로 빠른 아이템 이동"},
 {"id": "mowziesmobs", "name": "Mowzie's Mobs", "cat": "boss", "jar": "mowziesmobs-1.8.2.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/mowzies-mobs", "desc": "판타지 보스와 몹"},
 {"id": "naturescompass", "name": "Nature's Compass", "cat": "navigation", "jar": "NaturesCompass-1.20.1-1.12.0-forge.jar", "url": "https://github.com/MattCzyr/NaturesCompass", "desc": "바이옴 위치 찾기"},
 {"id": "noisiumed", "name": "Noisiumed", "cat": "perf", "jar": "noisiumed-forge-3.0.6+mc1.20-1.20.1.jar", "url": "https://github.com/Steveplays28/noisiumed", "desc": "지형 생성 계산 최적화"},
 {"id": "notenoughanimations", "name": "NotEnoughAnimations", "cat": "visual", "jar": "notenoughanimations-forge-1.12.8-mc1.20.1.jar", "url": "https://modrinth.com/mod/not-enough-animations", "desc": "3인칭 애니메이션 개선"},
 {"id": "nullscape", "name": "Nullscape", "cat": "terrain", "jar": "Nullscape_1.20.x_v1.2.8.jar", "url": "https://www.stardustlabs.net/", "desc": "엔드 지형 개편"},
 {"id": "octolib", "name": "OctoLib", "cat": "lib", "jar": "OctoLib-FORGE-0.5.0.2-1.20.1.jar", "url": "", "desc": "OctoStudios 라이브러리"},
 {"id": "oculus", "name": "Oculus", "cat": "visual", "jar": "oculus-mc1.20.1-1.8.0.jar", "url": "https://curseforge.com/minecraft/mc-mods/oculus", "desc": "셰이더 지원"},
 {"id": "openpartiesandclaims", "name": "Open Parties and Claims", "cat": "claim", "jar": "open-parties-and-claims-forge-1.20.1-0.34.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/open-parties-and-claims", "desc": "땅 보호·파티 관리"},
 {"id": "origins", "name": "Origins", "cat": "origin", "jar": "Origins-1.10.2mc.1.20.x.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/origins", "desc": "종족을 골라 고유 능력을 얻음"},
 {"id": "origins-plus-plus", "name": "Origins++", "cat": "origin", "jar": "origins-plus-plus-2.4.jar", "url": "https://github.com/QuantumXenon/origins-plus-plus", "desc": "오리진 100종 이상 추가"},
 {"id": "packetfixer", "name": "PacketFixer", "cat": "perf", "jar": "packetfixer-3.3.2-1.18-1.20.4-merged.jar", "url": "", "desc": "네트워크 패킷 오류 수정"},
 {"id": "parties", "name": "Parties", "cat": "claim", "jar": "Parties-1.20.1-2.5.2-forge.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/parties", "desc": "파티·아군 공격 방지·파티 HUD"},
 {"id": "patchouli", "name": "Patchouli", "cat": "info", "jar": "Patchouli-1.20.1-85-FORGE.jar", "url": "", "desc": "게임 안 안내서"},
 {"id": "pehkui", "name": "Pehkui", "cat": "lib", "jar": "Pehkui-3.8.2+1.20.1-forge.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/pehkui/", "desc": "몹·플레이어 크기 조절"},
 {"id": "placebo", "name": "Placebo", "cat": "lib", "jar": "Placebo-1.20.1-8.6.3.jar", "url": "", "desc": "Shadows 모드 라이브러리"},
 {"id": "playeranimator", "name": "Player Animator", "cat": "lib", "jar": "player-animation-lib-forge-1.0.2-rc1+1.20.jar", "url": "", "desc": "플레이어 애니메이션 라이브러리"},
 {"id": "polymorph", "name": "Polymorph", "cat": "inventory", "jar": "polymorph-forge-0.49.11+1.20.1.jar", "url": "", "desc": "레시피 겹칠 때 결과 선택"},
 {"id": "prism", "name": "Prism", "cat": "lib", "jar": "Prism-1.20.1-forge-1.0.5.jar", "url": "https://anthonyhilyard.com/", "desc": "색상 라이브러리"},
 {"id": "puzzleslib", "name": "Puzzles Lib", "cat": "lib", "jar": "PuzzlesLib-v8.1.36-1.20.1-Forge.jar", "url": "https://github.com/Fuzss/puzzles-lib", "desc": "Fuzs 모드 라이브러리"},
 {"id": "quark", "name": "Quark", "cat": "deco", "jar": "Quark-4.0-462.jar", "url": "", "desc": "바닐라풍 소소한 기능·블록 다수"},
 {"id": "resourcefulconfig", "name": "Resourceful Config", "cat": "lib", "jar": "resourcefulconfig-forge-1.20.1-2.1.3.jar", "url": "", "desc": "설정 라이브러리 (Structure Layout Optimizer에 필요)"},
 {"id": "resourcefullib", "name": "Resourceful Lib", "cat": "lib", "jar": "resourcefullib-forge-1.20.1-2.1.29.jar", "url": "", "desc": "Team Resourceful 라이브러리"},
 {"id": "retrodamageindicators", "name": "Retro Damage Indicators", "cat": "info", "jar": "retrodamageindicators-1.0.1.jar", "url": "", "desc": "몹 체력 표시"},
 {"id": "searchables", "name": "Searchables", "cat": "inventory", "jar": "Searchables-forge-1.20.1-1.0.3.jar", "url": "https://minecraft.curseforge.com/projects/searchables", "desc": "검색창 자동 완성 기능"},
 {"id": "servercore", "name": "ServerCore", "cat": "perf", "jar": "servercore-forge-1.5.2+1.20.1.jar", "url": "https://github.com/Wesley1808/ServerCore", "desc": "서버 최적화"},
 {"id": "shippy_ships", "name": "Shippy Ships", "cat": "vehicle", "jar": "shippy_ships-201.27.1-FORGE.jar", "url": "https://modrinth.com/mod/shippy-ships", "desc": "항해용 배 추가"},
 {"id": "shouldersurfing", "name": "Shoulder Surfing Reloaded", "cat": "inventory", "jar": "ShoulderSurfing-Forge-1.20.1-5.4.0.jar", "url": "https://github.com/Exopandora/ShoulderSurfing", "desc": "어깨 너머 3인칭 시점"},
 {"id": "voicechat", "name": "Simple Voice Chat", "cat": "comm", "jar": "voicechat-forge-1.20.1-2.6.22.jar", "url": "https://modrepo.de/minecraft/voicechat/overview", "desc": "게임 안 음성 채팅"},
 {"id": "connectormod", "name": "Sinytra Connector", "cat": "lib", "jar": "Connector-1.0.0-beta.49+1.20.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/sinytra-connector", "desc": "Fabric 모드를 Forge에서 실행"},
 {"id": "sodiumdynamiclights", "name": "Sodium Dynamic Lights", "cat": "visual", "jar": "sodium_dynamic_lights-2.0.2-1.20.1-forge.jar", "url": "https://github.com/txnimc/SodiumDynamicLights/", "desc": "Embeddium용 동적 조명"},
 {"id": "sodiumoptionsapi", "name": "Sodium Options API", "cat": "visual", "jar": "sodium_options_api-2.0.0-1.20.1-forge.jar", "url": "https://github.com/txnimc/SodiumOptionsAPI/", "desc": "그래픽 설정 화면 확장"},
 {"id": "spark", "name": "spark", "cat": "perf", "jar": "spark-1.10.53-forge.jar", "url": "", "desc": "성능 분석 도구"},
 {"id": "spartanshields", "name": "Spartan Shields", "cat": "armor", "jar": "SpartanShields-1.20.1-forge-3.1.1.jar", "url": "https://minecraft.curseforge.com/projects/spartan-shields", "desc": "다양한 방패 추가"},
 {"id": "spartanweaponry", "name": "Spartan Weaponry", "cat": "weapon", "jar": "SpartanWeaponry-1.20.1-forge-3.2.1-all.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/spartan-weaponry", "desc": "창·도끼·석궁 등 무기 대량 추가"},
 {"id": "stalwart_dungeons", "name": "Stalwart Dungeons", "cat": "dungeon", "jar": "stalwart-dungeons-1.20.1-1.2.8.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/stalwart-dungeons", "desc": "유물을 얻는 고난도 던전"},
 {"id": "structory", "name": "Structory", "cat": "village", "jar": "Structory_1.20.x_v1.3.5.jar", "url": "https://www.stardustlabs.net/", "desc": "분위기 있는 테마 구조물"},
 {"id": "structureessentials", "name": "Structure Essentials", "cat": "lib", "jar": "structureessentials-1.20.1-5.2.jar", "url": "", "desc": "구조물 생성 오류 수정"},
 {"id": "structure_gel", "name": "Structure Gel API", "cat": "lib", "jar": "structure_gel-1.20.1-2.16.2.jar", "url": "https://moddinglegacy.com/", "desc": "구조물 생성 API"},
 {"id": "structure_layout_optimizer", "name": "Structure Layout Optimizer", "cat": "perf", "jar": "structure_layout_optimizer-forge-1.0.12.jar", "url": "https://www.curseforge.com/projects/1087831", "desc": "마을 같은 조립식 구조물 배치 계산 최적화"},
 {"id": "supplementaries", "name": "Supplementaries", "cat": "deco", "jar": "supplementaries-1.20-3.1.45-forge.jar", "url": "", "desc": "기능성 장식 블록 다수"},
 {"id": "traveloptics", "name": "T.O Magic 'n Extras", "cat": "magic", "jar": "traveloptics-7.2.0-1.20.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/to-tweaks-irons-spells", "desc": "Iron's Spells용 주문·무기·장비 추가"},
 {"id": "terralith", "name": "Terralith", "cat": "terrain", "jar": "Terralith_1.20.x_v2.5.4.jar", "url": "https://www.stardustlabs.net/", "desc": "오버월드 바이옴 약 100종"},
 {"id": "aether", "name": "The Aether", "cat": "dimension", "jar": "aether-1.20.1-1.5.2-neoforge.jar", "url": "https://modrinth.com/mod/aether", "desc": "하늘섬 차원"},
 {"id": "twilightforest", "name": "The Twilight Forest", "cat": "dimension", "jar": "twilightforest-1.20.1-4.3.2508-universal.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest", "desc": "보스가 있는 황혼의 숲 차원"},
 {"id": "tinker_in_caves", "name": "Tinker in Caves", "cat": "weapon", "jar": "tinker_in_caves-1.1.0.jar", "url": "", "desc": "Alex's Caves 재료를 Tinkers에 추가"},
 {"id": "tinkers_better_combat", "name": "Tinkers' Better Combat", "cat": "weapon", "jar": "TinkerBetterCombat 0.14.jar", "url": "", "desc": "Tinkers 무기에 Better Combat 공격 적용"},
 {"id": "tconstruct", "name": "Tinkers' Construct", "cat": "weapon", "jar": "TConstruct-1.20.1-3.12.1.231.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/tinkers-construct", "desc": "부품을 조합해 도구·무기 제작"},
 {"id": "tinkersdelight", "name": "Tinkers' Delight", "cat": "cooking", "jar": "tinkersdelight-1.2.0-forge-1.20.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/tinker-delight", "desc": "Tinkers 연동 요리"},
 {"id": "tinkerslevellingaddon", "name": "Tinkers' Levelling Addon", "cat": "weapon", "jar": "TinkersLevellingAddon-1.20.1-1.5.0.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/tinkers-levelling-addon/", "desc": "Tinkers 도구에 레벨업 추가"},
 {"id": "toms_storage", "name": "Tom's Simple Storage", "cat": "storage", "jar": "toms_storage-1.20-1.7.1.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/toms-storage", "desc": "여러 상자를 한 단말기로 관리"},
 {"id": "t_and_t", "name": "Towns and Towers", "cat": "village", "jar": "Towns-and-Towers-1.12-Fabric+Forge.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/towns-and-towers", "desc": "새 마을·전초기지·배"},
 {"id": "trade_cycling", "name": "Trade Cycling", "cat": "quest", "jar": "trade-cycling-forge-1.20.1-1.0.7.jar", "url": "", "desc": "주민 거래 목록 새로 고침"},
 {"id": "travelersbackpack", "name": "Traveler's Backpack", "cat": "storage", "jar": "travelersbackpack-forge-1.20.1-9.1.61.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/travelers-backpack", "desc": "업그레이드 가능한 가방"},
 {"id": "twilightdelight", "name": "Twilight's Flavor & Delight", "cat": "cooking", "jar": "twilightdelight-2.2.10.jar", "url": "", "desc": "황혼의 숲 재료 요리"},
 {"id": "txnilib", "name": "TxniLib", "cat": "lib", "jar": "txnilib-2.1.0-1.20.1-forge.jar", "url": "https://github.com/txnimc/TxniLib", "desc": "라이브러리"},
 {"id": "vag", "name": "Vanilla Animated Guns", "cat": "weapon", "jar": "vag-1.0.0-1.20.1.jar", "url": "", "desc": "마법 테마 총기 추가"},
 {"id": "variantsandventures", "name": "Variants&Ventures", "cat": "mobs", "jar": "variantsandventures-forge-1.0.31-mc1.20.1.jar", "url": "https://github.com/Faboslav/variants-and-ventures", "desc": "바닐라 몹 변종 추가"},
 {"id": "vc_audio_distance", "name": "Voice Physics", "cat": "comm", "jar": "voice-physics-forge-neoforge-2.13.0-mc1.16.5-26.x.jar", "url": "https://github.com/Shamanalle/voice-physics", "desc": "음성 채팅 거리·벽 차음"},
 {"id": "waveycapes", "name": "WaveyCapes", "cat": "visual", "jar": "waveycapes-forge-1.11.3-mc1.20.1.jar", "url": "https://modrinth.com/mod/wavey-capes", "desc": "망토가 바람에 펄럭임"},
 {"id": "waystones", "name": "Waystones", "cat": "navigation", "jar": "waystones-forge-1.20.1-14.1.21.jar", "url": "https://mods.twelveiterations.com/minecraft/waystones", "desc": "웨이스톤 사이 순간이동"},
 {"id": "watut", "name": "What Are They Up To", "cat": "comm", "jar": "watut-forge-1.20.1-1.2.3.jar", "url": "", "desc": "다른 플레이어 상태(입력 중 등) 표시"},
 {"id": "servernick", "name": "Server Nick", "cat": "comm", "jar": "Server Nick (Forge 1.20.1)", "url": "https://www.curseforge.com/minecraft/mc-mods/server-nick", "desc": "/nick으로 서버 안 표시 이름 바꾸기"},
 {"id": "dungeons_arise", "name": "When Dungeons Arise", "cat": "dungeon", "jar": "DungeonsArise-1.20.x-2.1.58-release.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/when-dungeons-arise", "desc": "대형 던전·구조물"},
 {"id": "dungeons_arise_seven_seas", "name": "When Dungeons Arise: Seven Seas", "cat": "dungeon", "jar": "DungeonsAriseSevenSeas-1.20.x-1.0.2-forge.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/when-dungeons-arise", "desc": "바다의 대형 선박 구조물"},
 {"id": "wunderlib", "name": "WunderLib", "cat": "lib", "jar": "WunderLib-20.0.2.jar", "url": "https://github.com/quiqueck/wunderlib", "desc": "유틸리티 라이브러리"},
 {"id": "yet_another_config_lib_v3", "name": "YetAnotherConfigLib", "cat": "lib", "jar": "yet_another_config_lib_v3-3.6.6+1.20.1-forge.jar", "url": "", "desc": "YACL 설정 라이브러리"},
 {"id": "yungsapi", "name": "YUNG's API", "cat": "lib", "jar": "YungsApi-1.20-Forge-4.0.6.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-api", "desc": "YUNG 모드 라이브러리"},
 {"id": "bettercaves", "name": "YUNG's Better Caves", "cat": "terrain", "jar": "YUNGs-Better-Caves-Forge-1.20.1-2.0.10.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-caves", "desc": "동굴 생성 개편"},
 {"id": "betterdeserttemples", "name": "YUNG's Better Desert Temples", "cat": "vanillastruct", "jar": "YungsBetterDesertTemples-1.20-Forge-3.0.3.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-desert-temples", "desc": "사막 사원 개편"},
 {"id": "betterdungeons", "name": "YUNG's Better Dungeons", "cat": "vanillastruct", "jar": "YungsBetterDungeons-1.20-Forge-4.0.4.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-dungeons", "desc": "몬스터 던전 개편"},
 {"id": "betterendisland", "name": "YUNG's Better End Island", "cat": "vanillastruct", "jar": "YungsBetterEndIsland-1.20-Forge-2.0.6.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-end-island", "desc": "엔더 드래곤 섬 개편"},
 {"id": "betterjungletemples", "name": "YUNG's Better Jungle Temples", "cat": "vanillastruct", "jar": "YungsBetterJungleTemples-1.20-Forge-2.0.5.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-jungle-temples", "desc": "정글 사원 개편"},
 {"id": "bettermineshafts", "name": "YUNG's Better Mineshafts", "cat": "vanillastruct", "jar": "YungsBetterMineshafts-1.20-Forge-4.0.4.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-mineshafts-forge", "desc": "폐광 개편"},
 {"id": "betterfortresses", "name": "YUNG's Better Nether Fortresses", "cat": "vanillastruct", "jar": "YungsBetterNetherFortresses-1.20-Forge-2.0.6.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-nether-fortresses", "desc": "네더 요새 개편"},
 {"id": "betteroceanmonuments", "name": "YUNG's Better Ocean Monuments", "cat": "vanillastruct", "jar": "YungsBetterOceanMonuments-1.20-Forge-3.0.4.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-ocean-monuments", "desc": "해저 유적 개편"},
 {"id": "betterstrongholds", "name": "YUNG's Better Strongholds", "cat": "vanillastruct", "jar": "YungsBetterStrongholds-1.20-Forge-4.0.3.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-strongholds", "desc": "엔드 요새 개편"},
 {"id": "betterwitchhuts", "name": "YUNG's Better Witch Huts", "cat": "vanillastruct", "jar": "YungsBetterWitchHuts-1.20-Forge-3.0.3.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-better-witch-huts", "desc": "마녀 오두막 개편"},
 {"id": "yungsbridges", "name": "YUNG's Bridges", "cat": "vanillastruct", "jar": "YungsBridges-1.20-Forge-4.0.3.jar", "url": "https://www.curseforge.com/minecraft/mc-mods/yungs-bridges", "desc": "자연 생성 다리"},
 {"id": "zeta", "name": "Zeta", "cat": "lib", "jar": "Zeta-1.0-31.jar", "url": "", "desc": "Quark 라이브러리"}
];
