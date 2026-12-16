---
sidebar_position: 9
title: CLF 綜合模擬考 B 卷（65 題）
---

# CLF 綜合模擬考 B 卷（65 題）

這是**第二份** CLF-C02 綜合模擬考（B 卷）：65 題全新原創、與第一份完全不同，用來加大練習量、檢驗你是否真的融會貫通。依官方四大領域權重配題：雲端概念、安全與合規、技術與服務、帳務定價與支援。按上方「**開始作答**」開始計時（約 90 分鐘），全部做完後按「**交卷**」即顯示分數與各領域答對率；含少數**複選（Choose TWO）**題，其餘為單選。所有題目皆為**原創**仿風格內容，非真實考題。

<ExamMode time={90} pass={70} domains={[
  {name: '雲端概念', from: 1, to: 16},
  {name: '安全與合規', from: 17, to: 35},
  {name: '技術與服務', from: 36, to: 57},
  {name: '帳務、定價與支援', from: 58, to: 65},
]}>

## 第一部分　雲端概念

<Quiz
  qnum={1}
  total={65}
  question="一家新創公司原本每年都要先編列一大筆預算採購實體伺服器，才能推出新產品。改用 AWS 之後，他們改成依照實際使用量按月付費，不再需要一次拿出大筆資金。這最能代表雲端的哪一項好處？"
  options={[
    '規模經濟帶來更低的單位成本',
    '以可變支出（opex）取代資本支出（capex）',
    '不必再預估容量',
    '在數分鐘內完成全球部署',
  ]}
  answer={1}>

**正解：B** — 題幹重點是「不再一次拿大錢買伺服器，改成用多少付多少」，這正是「以可變支出取代資本支出」。A 規模經濟是指 AWS 匯集大量客戶用量後壓低整體成本，與此處付費方式無關；C 不必預估容量講的是容量規劃，不是付款方式；D 全球部署與資金形態無關。

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="一家零售商每年旺季流量是平日的 10 倍，過去為了應付旺季必須長年維持大量閒置伺服器。改用 AWS 後，他們希望資源能隨流量自動擴張、閒置時自動縮減，以免為用不到的容量付錢。這最符合雲端的哪一項特性？"
  options={[
    '敏捷（Agility）',
    '高可用性（High Availability）',
    '彈性（Elasticity）',
    '容錯（Fault Tolerance）',
  ]}
  answer={2}>

**正解：C** — 彈性（Elasticity）指的就是資源能依照需求自動增加或減少，用多少配多少。A 敏捷強調的是能快速嘗試新點子、縮短上線時間；B 高可用性是指系統盡量不中斷；D 容錯是指部分元件壞掉仍能運作。題幹講的是「隨流量自動增減」，對應的是彈性。

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="某團隊想驗證一個新功能的市場反應，過去採購與架設環境要等好幾週。現在他們只要幾分鐘就能在 AWS 開好所需資源，失敗了就直接刪除、幾乎不浪費成本，因此能更頻繁地嘗試新想法。這最能代表雲端的哪一項好處？"
  options={[
    '規模經濟',
    '不必預估容量',
    '提升速度與敏捷',
    '以可變支出取代資本支出',
  ]}
  answer={2}>

**正解：C** — 「幾分鐘就能開好資源、能更頻繁嘗試新想法」描述的是縮短取得資源的時間、加快創新步調，也就是「提升速度與敏捷」。A、D 講的是成本結構；B 講的是容量規劃。題幹核心是「快」與「勇於嘗試」，所以是速度與敏捷。

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="某公司將所有工作負載完全建置在 AWS 上，不保留任何地端機房，也不需要與自家資料中心互連。這屬於哪一種雲端部署模型？"
  options={[
    '混合雲（Hybrid）',
    '公有雲（Cloud / Public）',
    '地端（On-premises）',
    '多雲（Multi-cloud）',
  ]}
  answer={1}>

**正解：B** — 全部建在雲端、完全不保留地端環境，屬於公有雲（全雲端）部署模型。A 混合雲是地端與雲端並存並互連；C 地端是全部自建機房；D 多雲是同時使用多家雲端供應商，與題幹只提到 AWS 不符。

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="一位解決方案架構師想透過撰寫程式碼自動化方式管理基礎設施，讓測試、正式環境能用同一份範本重複、一致地部署，避免人工在主控台手動點按造成差異。下列哪一項 AWS 服務最適合？"
  options={[
    'AWS CloudFormation',
    'Amazon CloudWatch',
    'AWS Config',
    'Amazon CloudFront',
  ]}
  answer={0}>

**正解：A** — AWS CloudFormation 是以範本（程式碼）描述並部署基礎設施，也就是基礎設施即程式碼（IaC），能重複且一致地建立相同環境。B CloudWatch 是監控與觀測；C Config 是追蹤資源組態與合規；D CloudFront 是內容傳遞網路（CDN），都不是用來定義與部署基礎設施。

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="關於 AWS 全球基礎建設中「區域（Region）」與「可用區域（Availability Zone, AZ）」的敘述，下列哪一項正確？"
  options={[
    '一個可用區域內一定只包含一個區域',
    '一個區域由一個或多個彼此實體隔離的可用區域組成',
    '可用區域主要用來快取靜態內容給使用者就近存取',
    '所有可用區域共用同一棟資料中心建築以降低延遲',
  ]}
  answer={1}>

**正解：B** — 一個區域（Region）由一個或多個可用區域（AZ）組成，各 AZ 之間彼此實體隔離、使用獨立的電力與網路，以提升容錯與可用性。A 關係講反了（是區域包含 AZ）；C 快取靜態內容是邊緣節點的工作；D AZ 之間刻意分散在不同設施，不會共用同一棟建築。

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="一家媒體公司希望把影片等靜態內容快取在距離全球使用者最近的地點，以降低延遲、加快載入。AWS 全球基礎建設中，哪一項設施最適合這個需求？"
  options={[
    '可用區域（Availability Zone）',
    '區域（Region）',
    '邊緣節點（Edge Location）',
    '本地區域（Local Zone）',
  ]}
  answer={2}>

**正解：C** — 邊緣節點（Edge Location）遍布全球，專門用來把內容快取在離使用者最近之處（例如搭配 CloudFront）以降低延遲。A 可用區域與 B 區域是運算與儲存的核心設施，並非專為就近快取設計；D 本地區域是把少數服務延伸到更靠近使用者的都會區，但就近快取靜態內容的典型設施是邊緣節點。

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="一家公司正在評估從自建機房遷移到 AWS 公有雲。相較於自建機房，使用 AWS 可以帶來哪些好處？（選兩項）"
  options={[
    '由 AWS 負責機房的電力、冷卻與實體設施維運，公司可專注在應用',
    '公司能完全掌控並自行維護底層實體硬體',
    '受惠於規模經濟，享有更低的隨用隨付價格',
    '能完全免除對任何安全性與合規的責任',
    '可一次買斷所有硬體，不再有任何月費',
  ]}
  answer={[0, 2]}>

**正解：A、C** — 用公有雲時，機房的電力、冷卻與實體維運由 AWS 負責（A），公司能專注在應用；同時 AWS 匯集大量客戶，透過規模經濟壓低成本，使用者享有更低的隨用隨付價格（C）。B 說法反了，公有雲下不是由公司自行維護實體硬體；D 錯，AWS 採責任共擔模型，安全與合規是雙方共同承擔；E 錯，雲端是依用量付費，不是一次買斷。

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="某公司在瀏覽器登入即可使用一套現成的電子郵件與文件協作軟體，不需要自行安裝或維護底層伺服器、作業系統或應用程式本身。這屬於哪一種雲端服務模型？"
  options={[
    'IaaS（基礎設施即服務）',
    'PaaS（平台即服務）',
    'SaaS（軟體即服務）',
    '地端授權（On-premises License）',
  ]}
  answer={2}>

**正解：C** — 直接使用現成的完整應用軟體、完全不管底層伺服器與系統，屬於 SaaS（軟體即服務）。A IaaS 提供的是虛擬伺服器、儲存、網路等基礎資源，使用者仍要自行管理作業系統與應用；B PaaS 提供開發與部署平台，使用者負責自己的程式碼；D 地端授權是在自家機房安裝軟體。

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="一位開發者只想租用虛擬伺服器、儲存與網路等基礎資源，並自行安裝與管理作業系統、中介軟體與應用程式，以獲得最大的掌控彈性。這最符合哪一種服務模型？"
  options={[
    'IaaS（基礎設施即服務）',
    'PaaS（平台即服務）',
    'SaaS（軟體即服務）',
    'FaaS（函式即服務）',
  ]}
  answer={0}>

**正解：A** — 租用虛擬伺服器、儲存、網路這類基礎資源，並自行管理作業系統與上層軟體，正是 IaaS（基礎設施即服務），掌控程度最高。B PaaS 把作業系統與平台也交給供應商管理，使用者只管程式碼；C SaaS 連應用都由供應商提供；D FaaS 以事件觸發執行函式，使用者不管伺服器。

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="某跨國企業因法規要求，必須將特定資料存放在使用者所在國家境內，同時也希望降低使用者存取延遲。他們應優先考量 AWS 全球基礎建設中的哪一項設計決策？"
  options={[
    '選擇位於該國家或鄰近地區的區域（Region）來部署',
    '只要增加同一可用區域內的執行個體數量即可',
    '把所有資料都放在邊緣節點做永久儲存',
    '使用混合雲，所有資料一律留在地端',
  ]}
  answer={0}>

**正解：A** — 資料落地（符合當地法規）與降低延遲的關鍵，是選擇位於目標國家或鄰近地區的區域（Region）來部署，因為區域代表資料實際存放的地理位置。B 只增加同一 AZ 的執行個體無助於跨地理的落地與延遲；C 邊緣節點是暫時快取，不是用來永久儲存主要資料；D 題幹是要用雲端降低延遲，而非一律留地端。

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="在 AWS Well-Architected Framework（架構完善框架）中，下列哪一項是其中一個支柱？"
  options={[
    '成本最大化（Cost Maximization）',
    '卓越營運（Operational Excellence）',
    '供應商鎖定（Vendor Lock-in）',
    '手動部署（Manual Deployment）',
  ]}
  answer={1}>

**正解：B** — Well-Architected Framework 的支柱包括：卓越營運、安全性、可靠性、效能效率、成本最佳化，以及永續性。因此「卓越營運」是正確支柱。A 應是「成本最佳化」而非「成本最大化」；C 供應商鎖定與 D 手動部署都不是支柱，反而是應盡量避免的狀況。

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="一個系統目前只部署在單一可用區域，團隊擔心一旦該可用區域發生故障就會整個停擺。依照 AWS 架構最佳實務，下列哪一項做法最能提升可用性？"
  options={[
    '把更多執行個體全部集中到同一個可用區域',
    '將工作負載跨同一區域內的多個可用區域部署',
    '把系統改回地端單一機房以便掌控',
    '停用自動擴展以維持固定容量',
  ]}
  answer={1}>

**正解：B** — 將工作負載跨同一區域內的多個可用區域部署，當其中一個 AZ 故障時其他 AZ 仍可服務，能有效提升可用性。A 全部集中在同一 AZ，該 AZ 故障仍會整個停擺；C 改回單一機房反而更脆弱；D 停用自動擴展與提升可用性無關，反而降低應變能力。

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="一家公司想在雲端上線一套服務，希望同一套基礎設施能在開發、測試、正式三個環境之間重複且一致地部署，並把部署過程納入版本控管與審查。下列哪一種做法最符合這個目標？"
  options={[
    '每個環境都由工程師手動在主控台逐一點選建立',
    '採用基礎設施即程式碼（IaC），以範本自動化部署',
    '只在正式環境建立資源，其餘環境共用正式環境',
    '以電子郵件記錄每次手動變更的步驟',
  ]}
  answer={1}>

**正解：B** — 以範本描述並自動化部署，就是基礎設施即程式碼（IaC，例如 CloudFormation），能讓多個環境重複、一致地建立，並把範本納入版本控管與審查。A、D 都是手動流程，容易出錯且難以一致；C 讓多個環境共用正式環境違反環境隔離原則，風險很高。

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="關於雲端「規模經濟（Economies of Scale）」帶來的好處，下列哪一項敘述最正確？"
  options={[
    '因為每位客戶都必須預先採購硬體，成本才會下降',
    '由於 AWS 匯集大量客戶的用量，可取得更低的整體成本並回饋為更低的隨用隨付價格',
    '規模經濟代表客戶必須簽訂長期合約才能使用雲端',
    '規模經濟指的是單一客戶自行採購越多硬體越便宜',
  ]}
  answer={1}>

**正解：B** — 規模經濟指 AWS 匯集眾多客戶的龐大用量，因此在採購與營運上取得更低的整體成本，並以更低的隨用隨付價格回饋給使用者。A、D 把成本下降的原因錯歸為客戶自行採購硬體；C 規模經濟與是否簽長約無關，雲端本質是隨用隨付。

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="某團隊既希望能用圖形化介面手動操作與檢視資源，也希望能用腳本或程式自動化部署流程，以便納入 CI/CD。他們可以透過哪些方式存取與操作 AWS 服務？（選兩項）"
  options={[
    'AWS 管理主控台（Management Console）',
    'AWS CLI 或 AWS SDK',
    '只能透過實體前往資料中心操作',
    '只能以電子郵件向 AWS 申請每一次變更',
    '只能使用第三方封閉工具，AWS 不提供官方介面',
  ]}
  answer={[0, 1]}>

**正解：A、B** — AWS 管理主控台提供圖形化介面，適合手動操作與檢視（A）；AWS CLI 與 SDK 則適合以指令或程式自動化，便於納入 CI/CD（B）。C、D、E 都不是 AWS 的存取方式，AWS 官方提供主控台、CLI 與 SDK 三種主要介面，無需實體前往機房或以電子郵件逐案申請。

</Quiz>

## 第二部分　安全與合規

<Quiz
  qnum={17}
  total={65}
  question="一家公司把應用程式部署在 AWS 上。依據責任共擔模型，下列哪一項明確屬於 AWS 的責任？"
  options={[
    '設定 EC2 執行個體上作業系統的安全性更新',
    '維護資料中心的實體安全與電力設施',
    '為 S3 儲存貯體設定正確的存取政策',
    '管理應用程式層的使用者帳號與密碼',
  ]}
  answer={1}>

**正解：B** — 實體設施、硬體、全球基礎設施（資料中心的實體安全、電力、網路）屬於「雲端本身的安全（security OF the cloud）」，由 AWS 負責。A（作業系統修補）、C（S3 存取政策）、D（應用程式帳號）都屬於客戶在雲端中的安全（security IN the cloud）。

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="某團隊使用 Amazon EC2 執行一套自行安裝的資料庫。依據責任共擔模型，下列哪一項屬於客戶的責任？"
  options={[
    '更換故障的實體伺服器硬碟',
    '為執行個體上的客體作業系統套用安全修補程式',
    '維護 AWS 區域之間的骨幹網路',
    '確保資料中心的空調與散熱正常',
  ]}
  answer={1}>

**正解：B** — 在 EC2（IaaS）上，客體作業系統的修補、設定與資料加密屬於客戶責任。A、C、D 都是 AWS 負責的底層基礎設施與硬體維運。

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="一位系統管理員目前每天都用 AWS 帳戶的 root 使用者登入主控台做例行工作。為了提升安全性，最應該採取的做法是什麼？"
  options={[
    '把 root 使用者的密碼設定得更長更複雜',
    '為日常作業建立具備所需權限的 IAM 使用者，並把 root 使用者鎖起來只在必要時使用',
    '把 root 使用者的存取金鑰分享給團隊成員共用',
    '停用這個 AWS 帳戶的 CloudTrail 記錄以減少雜訊',
  ]}
  answer={1}>

**正解：B** — 最佳實務是不要用 root 使用者做日常作業，改為建立權限適當的 IAM 使用者（或角色），root 僅保留給少數必須用它的任務。A 無法降低過度使用 root 的風險；C 分享憑證違反安全原則；D 關閉稽核記錄反而更危險。

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="一名開發人員只需要讀取某個特定 S3 儲存貯體中的物件。下列哪一項政策設定最符合最小權限原則？"
  options={[
    '授予該使用者對所有 AWS 服務的完整管理員權限',
    '只授予對該特定儲存貯體的 s3:GetObject 讀取權限',
    '授予對所有 S3 儲存貯體的完整讀寫刪除權限',
    '把該使用者加入擁有 PowerUser 權限的群組',
  ]}
  answer={1}>

**正解：B** — 最小權限原則是只給完成工作所需的最小權限。此人只要讀取某個儲存貯體，就只授予該儲存貯體的 `s3:GetObject`。A、C、D 都給了遠超過需求的權限。

</Quiz>

<Quiz
  qnum={21}
  total={65}
  question="一家受稽核的公司需要自助下載 AWS 的 SOC、ISO 與 PCI DSS 合規報告，提供給外部稽核單位。應該使用哪一項 AWS 服務？"
  options={[
    'AWS Trusted Advisor',
    'AWS Artifact',
    'AWS CloudTrail',
    'AWS Config',
  ]}
  answer={1}>

**正解：B** — AWS Artifact 是隨選取得 AWS 合規報告與協議（SOC、ISO、PCI DSS 等）的入口。Trusted Advisor 提供最佳實務建議；CloudTrail 記錄 API 活動；Config 評估資源組態。

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="安全團隊需要查出「某個 IAM 使用者在什麼時間呼叫了哪些 AWS API」，以便事後調查。最適合提供這類帳戶活動稽核紀錄的服務是哪一個？"
  options={[
    'Amazon CloudWatch',
    'AWS CloudTrail',
    'AWS Config',
    'Amazon Inspector',
  ]}
  answer={1}>

**正解：B** — AWS CloudTrail 記錄帳戶中的 API 呼叫與帳戶活動（誰、何時、做了什麼），是稽核與鑑識的核心。CloudWatch 著重指標與日誌監控；Config 看資源組態變化；Inspector 做漏洞掃描。

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="一家公司想持續評估其 AWS 資源的組態是否符合內部規範（例如「所有 EBS 磁碟區都必須加密」），並在不符合時收到通知。最適合的服務是哪一個？"
  options={[
    'AWS Config',
    'AWS CloudTrail',
    'Amazon Macie',
    'AWS Shield',
  ]}
  answer={0}>

**正解：A** — AWS Config 持續記錄並評估資源組態是否符合所定義的規則，可偵測不合規並觸發通知。CloudTrail 記的是 API 活動而非組態合規；Macie 專注於 S3 中的敏感資料；Shield 防 DDoS。

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="某網站經常遭遇 SQL 注入與跨站腳本（XSS）等常見 Web 應用層攻擊。下列哪一項 AWS 服務最適合用來過濾這類惡意 HTTP 請求？"
  options={[
    'AWS WAF',
    'Amazon GuardDuty',
    'AWS KMS',
    'Amazon Cognito',
  ]}
  answer={0}>

**正解：A** — AWS WAF（Web 應用程式防火牆）可依規則過濾常見 Web 攻擊，例如 SQL 注入與 XSS。GuardDuty 做威脅偵測；KMS 管理加密金鑰；Cognito 處理使用者身分驗證。

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="關於 AWS Shield，下列哪些敘述正確？（選兩項）"
  options={[
    'AWS Shield 專門用來防護分散式阻斷服務（DDoS）攻擊',
    'AWS Shield Standard 對所有 AWS 客戶自動提供且無額外費用',
    'AWS Shield 的主要用途是輪替資料庫密碼',
    'AWS Shield 可用來為 S3 中的敏感資料分類',
    'AWS Shield 會替你修補 EC2 作業系統的漏洞',
  ]}
  answer={[0,1]}>

**正解：A、B** — AWS Shield 是專門對付 DDoS 攻擊的服務，其中 Shield Standard 對所有客戶自動啟用且免費（進階防護為付費的 Shield Advanced）。C 是 Secrets Manager 的功能；D 是 Macie 的功能；E 是 Inspector/客戶責任範疇。

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="開發團隊希望把資料庫憑證集中保管，並能自動定期輪替，避免把密碼寫死在程式碼裡。最適合的 AWS 服務是哪一個？"
  options={[
    'AWS Secrets Manager',
    'AWS CloudTrail',
    'Amazon Inspector',
    'AWS Artifact',
  ]}
  answer={0}>

**正解：A** — AWS Secrets Manager 可集中儲存機密（如資料庫憑證、API 金鑰），並支援自動輪替，讓應用程式在執行時取用而不必把密碼寫死。其他選項都不是機密管理服務。

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="一家公司需要建立、管理並控管用於加密各種 AWS 服務資料的加密金鑰，並與 CloudTrail 整合以稽核金鑰使用情形。最適合的服務是哪一個？"
  options={[
    'AWS KMS（Key Management Service）',
    'Amazon GuardDuty',
    'AWS WAF',
    'Amazon Cognito',
  ]}
  answer={0}>

**正解：A** — AWS KMS 讓你集中建立與管理加密金鑰，並可與許多 AWS 服務整合進行加密，金鑰使用也能透過 CloudTrail 稽核。GuardDuty、WAF、Cognito 分別負責威脅偵測、Web 防火牆與身分驗證。

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="安全團隊想自動掃描 EC2 執行個體與容器映像，找出已知的軟體漏洞（CVE）與意外的網路曝險。最適合的 AWS 服務是哪一個？"
  options={[
    'Amazon Inspector',
    'AWS Config',
    'AWS Secrets Manager',
    'Amazon Macie',
  ]}
  answer={0}>

**正解：A** — Amazon Inspector 自動持續掃描 EC2 執行個體與容器映像（ECR）中的軟體漏洞與網路曝險。Config 看組態合規；Secrets Manager 管機密；Macie 掃 S3 敏感資料。

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="某公司想要一項以機器學習持續分析 CloudTrail、VPC Flow Logs 與 DNS 日誌，自動偵測異常與潛在威脅（如遭入侵的執行個體）的受管服務。應選擇哪一個？"
  options={[
    'Amazon GuardDuty',
    'AWS Trusted Advisor',
    'AWS Artifact',
    'AWS WAF',
  ]}
  answer={0}>

**正解：A** — Amazon GuardDuty 是智慧型威脅偵測服務，運用機器學習持續分析多種日誌來源以找出可疑活動。Trusted Advisor 給最佳實務建議；Artifact 提供合規報告；WAF 過濾 Web 請求。

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="一個在 EC2 上執行的應用程式需要存取 S3 儲存貯體。依照安全最佳實務，應該如何讓應用程式取得授權？"
  options={[
    '把長期存取金鑰寫死在應用程式的設定檔裡',
    '為 EC2 執行個體指派一個 IAM 角色，讓應用程式使用自動輪替的臨時憑證',
    '使用 root 使用者的存取金鑰讓應用程式呼叫 S3',
    '把 IAM 使用者的密碼硬編碼進程式碼',
  ]}
  answer={1}>

**正解：B** — 最佳實務是為 EC2 指派 IAM 角色，應用程式即可自動取得會定期輪替的臨時安全憑證，不必管理或儲存長期金鑰。A、C、D 都涉及硬編碼或濫用長期／root 憑證，風險很高。

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="一家企業擁有數十個 AWS 帳戶，想從中央統一限制所有成員帳戶「不得使用特定區域或特定服務」。最適合達成此目的的機制是什麼？"
  options={[
    '在每個帳戶個別建立相同的 IAM 使用者政策',
    '使用 AWS Organizations 搭配服務控制政策（SCP）集中設定權限邊界',
    '為每個帳戶啟用 AWS Shield Advanced',
    '在每個帳戶手動設定安全群組',
  ]}
  answer={1}>

**正解：B** — AWS Organizations 可集中管理多個帳戶，服務控制政策（SCP）能從組織層級設定所有成員帳戶的最大權限邊界（例如封鎖某些區域或服務）。A 做法分散且難維護；C 防 DDoS；D 控制網路流量，皆非此用途。

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="在 AWS 帳戶登入時啟用多重要素驗證（MFA）的主要安全好處是什麼？"
  options={[
    '可以降低 S3 的儲存費用',
    '即使密碼外洩，攻擊者缺少第二項驗證要素仍難以登入',
    '可以自動加密所有 EBS 磁碟區',
    '能提升 EC2 執行個體的運算效能',
  ]}
  answer={1}>

**正解：B** — MFA 在密碼之外再要求第二項驗證（如驗證器 App 產生的一次性碼），即使密碼被竊，攻擊者少了第二要素仍無法輕易登入。其他選項與 MFA 的用途無關。

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="關於 AWS 的合規與法規，下列哪一項敘述正確？"
  options={[
    'AWS 取得的合規認證會自動讓客戶部署的所有應用程式都合規，客戶無需再做任何事',
    'AWS 達成並維護許多合規方案（如 PCI DSS、ISO、SOC），客戶仍須負責自己在雲端中資料與應用的合規',
    '合規只是 AWS 的責任，與客戶完全無關',
    '客戶無法取得任何 AWS 的合規證明文件',
  ]}
  answer={1}>

**正解：B** — AWS 維護眾多合規方案並通過第三方稽核，但這屬於「雲端本身」的合規；客戶在雲端中如何處理資料、設定與存取，仍須自行確保合規（責任共擔）。A、C 錯誤地把合規全推給 AWS；D 錯誤，客戶可透過 AWS Artifact 取得證明文件。

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="依據責任共擔模型，下列哪些項目屬於客戶的責任？（選兩項）"
  options={[
    '設定 IAM 使用者、群組與權限政策',
    '維護管理程式（Hypervisor）與底層虛擬化軟體',
    '加密存放在 S3 中的客戶資料並管理存取控制',
    '汰換資料中心中故障的網路交換器',
    '維護 AWS 全球邊緣據點的實體安全',
  ]}
  answer={[0,2]}>

**正解：A、C** — IAM 的使用者與權限設定、客戶資料的加密與存取控制都屬於「雲端中的安全」，由客戶負責。B（管理程式）、D（硬體汰換）、E（實體安全）都是 AWS 的「雲端本身」責任。

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="一位工程師在比較安全群組與網路存取控制清單（NACL）。下列哪一項敘述正確？"
  options={[
    '安全群組是無狀態的，NACL 是有狀態的',
    '安全群組作用於執行個體層級且為有狀態；NACL 作用於子網路層級且為無狀態',
    '安全群組與 NACL 都只能設定允許規則，無法設定拒絕規則',
    '安全群組作用於子網路層級，NACL 作用於執行個體層級',
  ]}
  answer={1}>

**正解：B** — 安全群組套用在執行個體（網路介面）層級且是有狀態的（回應流量自動放行）；NACL 套用在子網路層級且是無狀態的（進出需分別設規則），並可同時設定允許與拒絕規則。A、D 把兩者的特性顛倒；C 錯在 NACL 其實支援拒絕規則。

</Quiz>

## 第三部分　技術與服務

<Quiz
  qnum={36}
  total={65}
  question="某遊戲公司每月初要處理數百萬筆玩家結算資料，工作可切成大量彼此獨立的批次運算任務，希望由 AWS 自動配置與調度所需運算資源、跑完就釋放。最適合用哪項服務？"
  options={[
    'AWS Batch',
    'Amazon Lightsail',
    'Amazon EC2 保留執行個體',
    'AWS Elastic Beanstalk',
  ]}
  answer={0}>

**正解：A** — AWS Batch 專為大規模批次運算設計，會依任務量自動配置與調度運算資源、跑完即釋放，省去自管佇列與叢集。B Lightsail 是簡化版固定方案虛擬伺服器，不做批次調度；C 保留執行個體是計費折扣方案，不是批次排程服務；D Elastic Beanstalk 偏向部署 Web 應用程式，非批次作業。

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="開發團隊想把容器化的微服務跑在 AWS 上，但完全不想管理底層 EC2 執行個體、不想負責修補或擴充伺服器主機。最符合這個「無伺服器容器」需求的是哪個選項？"
  options={[
    '在自管的 EC2 上安裝 Docker 自行維運',
    'AWS Fargate',
    'Amazon EBS',
    'AWS Snowball',
  ]}
  answer={1}>

**正解：B** — AWS Fargate 是無伺服器的容器運算引擎，可搭配 ECS 或 EKS，讓團隊只管容器、不必佈建或管理底層 EC2 主機。A 自管 EC2 仍要負責主機維運；C EBS 是區塊儲存，不是運算；D Snowball 是實體資料搬移裝置。

</Quiz>

<Quiz
  qnum={38}
  total={65}
  question="一個小型個人部落格專案，使用者想要以每月固定、可預期的費用，快速取得含虛擬伺服器、固定 IP 與簡易管理介面的整套方案，不想處理複雜的 AWS 設定。最適合的服務是哪一個？"
  options={[
    'Amazon EC2 Spot 執行個體',
    'AWS Lambda',
    'Amazon Lightsail',
    'Amazon Redshift',
  ]}
  answer={2}>

**正解：C** — Amazon Lightsail 提供每月固定價、打包好的虛擬伺服器方案，含運算、固定 IP 與簡易主控台，很適合小型網站或個人專案快速上手。A Spot 價格會浮動且可能被回收；B Lambda 是函式運算，不提供整套伺服器方案；D Redshift 是資料倉儲。

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="一家公司需要一套與 MySQL 和 PostgreSQL 相容、但效能更高、儲存可自動擴充、由 AWS 完全受管的雲端原生關聯式資料庫引擎。最符合描述的是哪一項？"
  options={[
    'Amazon Aurora',
    'Amazon DynamoDB',
    'Amazon ElastiCache',
    'Amazon Neptune',
  ]}
  answer={0}>

**正解：A** — Amazon Aurora 是 AWS 自家雲端原生關聯式資料庫引擎，相容 MySQL 與 PostgreSQL，效能較高且儲存會自動擴充，由 AWS 完全受管。B DynamoDB 是 NoSQL 鍵值資料庫；C ElastiCache 是記憶體快取；D Neptune 是圖形資料庫。

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="某電商網站在熱門商品頁反覆從資料庫讀取相同資料，造成資料庫負載偏高、回應變慢。團隊想加一層記憶體內快取（支援 Redis 或 Memcached）來降低讀取延遲。最適合的受管服務是哪一個？"
  options={[
    'Amazon RDS 唯讀複本',
    'Amazon ElastiCache',
    'Amazon S3',
    'Amazon Athena',
  ]}
  answer={1}>

**正解：B** — Amazon ElastiCache 是受管的記憶體內快取服務，支援 Redis 與 Memcached，可把熱門資料放進記憶體、大幅降低重複讀取的延遲並減輕資料庫負載。A 唯讀複本能分攤讀取但非記憶體快取；C S3 是物件儲存；D Athena 是查詢服務。

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="一家企業要把分散在多種來源的原始資料做分類、清理與轉換（ETL），再載入資料倉儲供分析，並希望自動建立資料目錄。這項無伺服器 ETL 工作最適合用哪個服務？"
  options={[
    'AWS Glue',
    'Amazon QuickSight',
    'AWS Direct Connect',
    'Amazon EFS',
  ]}
  answer={0}>

**正解：A** — AWS Glue 是無伺服器的資料整合（ETL）服務，可探索、清理、轉換資料並自動建立資料目錄，再載入倉儲供分析。B QuickSight 是商業智慧視覺化工具，不做 ETL；C Direct Connect 是專線網路；D EFS 是檔案儲存。

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="開發團隊要發布一組 RESTful API，希望由受管服務負責流量管理、授權驗證、節流（throttling）與版本管理，後端可對接 Lambda 或 EC2。最適合用哪個服務當作 API 的統一入口？"
  options={[
    'Amazon API Gateway',
    'Amazon CloudFront',
    'Elastic Load Balancing',
    'Amazon Route 53',
  ]}
  answer={0}>

**正解：A** — Amazon API Gateway 是受管服務，專門用來建立、發布與維護 API，內建流量管理、授權、節流與版本控制，後端可對接 Lambda、EC2 等。B CloudFront 是內容傳遞（CDN）；C ELB 做負載平衡；D Route 53 是 DNS 服務。

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="某公司要在總部機房與 AWS 之間建立一條穩定、低延遲、頻寬一致且不經過公用網際網路的「專用實體連線」，以傳輸大量敏感資料。最適合的服務是哪一個？"
  options={[
    'AWS Site-to-Site VPN',
    'AWS Direct Connect',
    'Amazon CloudFront',
    'AWS Transit Gateway',
  ]}
  answer={1}>

**正解：B** — AWS Direct Connect 提供從機房到 AWS 的專用實體線路，頻寬一致、延遲低且不走公用網際網路，適合大量或敏感資料傳輸。A Site-to-Site VPN 走加密通道但仍經公用網際網路、頻寬不保證；C CloudFront 是 CDN；D Transit Gateway 用於串接多個網路。

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="管理團隊想對一大批 EC2 執行個體集中管理：遠端安全執行指令、修補作業系統、集中存放設定參數，且不必為每台開 SSH。最適合用哪個服務？"
  options={[
    'AWS Systems Manager',
    'Amazon CloudWatch',
    'AWS Trusted Advisor',
    'Amazon Inspector',
  ]}
  answer={0}>

**正解：A** — AWS Systems Manager 提供集中化的維運管理：遠端執行指令、修補管理、參數儲存（Parameter Store）等，可免開 SSH 就安全操作大批執行個體。B CloudWatch 偏監控與告警；C Trusted Advisor 提供最佳實務建議；D Inspector 做安全弱點評估。

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="某公司想找一套服務，能持續檢視整個 AWS 帳戶，依成本最佳化、效能、安全性、容錯與服務配額等面向，主動提供改善建議（例如找出閒置資源）。最符合的是哪一項？"
  options={[
    'Amazon CloudWatch',
    'AWS Trusted Advisor',
    'AWS CloudTrail',
    'AWS Config',
  ]}
  answer={1}>

**正解：B** — AWS Trusted Advisor 會依成本最佳化、效能、安全性、容錯與服務配額等面向檢視帳戶，主動提出改善建議（如找出閒置或使用不足的資源）。A CloudWatch 收集指標與日誌；C CloudTrail 記錄 API 操作；D Config 追蹤資源組態變更。

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="一家媒體公司有 50 TB 本機影片需要一次性搬移到 Amazon S3，但網際網路頻寬有限，用網路上傳要花好幾週。希望用 AWS 寄來的實體裝置把資料複製後再寄回。最適合哪個方案？"
  options={[
    'AWS Snowball Edge',
    'AWS Storage Gateway',
    'Amazon S3 Transfer Acceleration',
    'AWS DataSync',
  ]}
  answer={0}>

**正解：A** — AWS Snowball Edge 是 Snow 家族的實體搬移裝置，AWS 寄出後把資料複製進裝置再寄回，適合頻寬有限、要一次性搬移數十 TB 的情境。B Storage Gateway 做地端與雲端的長期混合儲存；C Transfer Acceleration 與 D DataSync 都走網路，受頻寬限制。

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="某在地端應用程式需要一個能無縫銜接雲端的混合儲存介面：本機保留常用資料的快取，同時把資料長期備份到 Amazon S3，對應用程式而言就像用本機 NFS/SMB 儲存。最適合哪個服務？"
  options={[
    'AWS Storage Gateway',
    'Amazon EFS',
    'AWS Snowmobile',
    'Amazon EBS',
  ]}
  answer={0}>

**正解：A** — AWS Storage Gateway 是混合雲儲存閘道，在地端提供 NFS/SMB 等介面並保留熱資料快取，背後把資料同步到 S3，讓既有應用程式無痛接上雲端儲存。B EFS 是雲端檔案系統；C Snowmobile 是超大規模一次性搬移卡車；D EBS 是 EC2 的區塊儲存。

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="一家公司要把靜態網站的所有圖片、CSS 與 JavaScript 檔案存放在高耐久、幾乎無限容量的雲端物件儲存中，並以 URL 直接提供下載。最適合的 AWS 服務是哪一個？"
  options={[
    'Amazon EBS',
    'Amazon S3',
    'Amazon EFS',
    'Amazon FSx',
  ]}
  answer={1}>

**正解：B** — Amazon S3 是物件儲存，耐久度極高、容量幾乎無限，每個物件都有 URL 可直接提供下載，非常適合存放靜態網站資產。A EBS 必須掛在 EC2 上當區塊硬碟；C EFS 是共享檔案系統；D FSx 是受管的特定檔案系統（如 Windows、Lustre）。

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="資料團隊想對存在 S3 裡的 CSV 與 JSON 記錄檔「臨機」用標準 SQL 直接查詢，不想先建置或管理任何伺服器、也不想把資料載入資料庫，按查詢掃描的資料量付費。最適合用哪個服務？"
  options={[
    'Amazon Athena',
    'Amazon Redshift',
    'Amazon RDS',
    'AWS Glue',
  ]}
  answer={0}>

**正解：A** — Amazon Athena 是無伺服器的互動式查詢服務，可直接用標準 SQL 查詢 S3 裡的資料，不需佈建伺服器或先載入資料庫，依查詢掃描的資料量計費。B Redshift 需佈建叢集（資料倉儲）；C RDS 要先把資料載入關聯式資料庫；D Glue 做 ETL，不是臨機查詢。

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="團隊有一組以 Kubernetes 編寫的容器化工作負載，想在 AWS 上以「受管的 Kubernetes」環境執行，沿用熟悉的 Kubernetes 生態系工具與 API。最適合哪個服務？"
  options={[
    'Amazon ECS（EC2 啟動類型）',
    'Amazon EKS',
    'AWS Elastic Beanstalk',
    'Amazon EC2 Auto Scaling',
  ]}
  answer={1}>

**正解：B** — Amazon EKS（Elastic Kubernetes Service）是 AWS 受管的 Kubernetes 服務，可直接沿用 Kubernetes 的工具與 API 執行容器工作負載。A ECS 是 AWS 自有的容器編排、非 Kubernetes；C Elastic Beanstalk 偏 Web 應用部署；D Auto Scaling 負責自動增減 EC2，不是容器編排。

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="某公司想監看 EC2 的 CPU 與記憶體等指標並依門檻觸發告警；同時也要能依流量在尖峰時自動增加、離峰時自動減少 EC2 執行個體數量。應搭配哪兩項服務？（選兩項）"
  options={[
    'Amazon CloudWatch',
    'Amazon EC2 Auto Scaling',
    'AWS CloudTrail',
    'Amazon Inspector',
    'AWS Config',
  ]}
  answer={[0,1]}>

**正解：A、B** — CloudWatch 收集 EC2 的指標並可依門檻觸發告警；EC2 Auto Scaling 依負載自動增減執行個體數量，兩者常搭配使用（CloudWatch 告警可觸發擴縮）。C CloudTrail 記錄 API 操作；D Inspector 做弱點評估；E Config 追蹤組態變更，皆不符合監控指標與自動擴縮的需求。

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="一台執行資料庫的 EC2 執行個體需要一顆可持續保存資料、支援快照備份、效能穩定、可像實體硬碟一樣掛載的區塊儲存磁碟區。最適合的服務是哪一個？"
  options={[
    'Amazon S3',
    'Amazon EBS',
    'Amazon EFS',
    'Amazon S3 Glacier',
  ]}
  answer={1}>

**正解：B** — Amazon EBS 提供掛載在單一 EC2 上的持久性區塊儲存磁碟區，支援快照備份、效能穩定，適合作資料庫等需要像硬碟一樣存取的工作負載。A S3 是物件儲存；C EFS 是多台共享的檔案儲存；D Glacier 是長期封存，存取有延遲。

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="一家公司要在 AWS 上建立一個邏輯隔離的虛擬網路，能自行定義 IP 位址範圍、切分公有與私有子網路、設定路由表與網際網路閘道以掌控流量。最符合這個需求的服務是哪一個？"
  options={[
    'Amazon VPC',
    'AWS Direct Connect',
    'Amazon Route 53',
    'Amazon CloudFront',
  ]}
  answer={0}>

**正解：A** — Amazon VPC（Virtual Private Cloud）讓你在 AWS 建立邏輯隔離的虛擬網路，可自訂 IP 範圍、公有／私有子網路、路由表與閘道，全面掌控網路流量。B Direct Connect 是專線連線；C Route 53 是 DNS；D CloudFront 是 CDN。

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="多台 Linux EC2 執行個體需要同時掛載並讀寫「同一份」共享檔案資料，且儲存容量要能隨檔案增減自動彈性伸縮。最適合用哪項服務？"
  options={[
    'Amazon EBS',
    'Amazon EFS',
    'Amazon S3 Glacier',
    'Amazon RDS',
  ]}
  answer={1}>

**正解：B** — Amazon EFS 是完全受管的彈性檔案系統，可讓多台 Linux EC2 同時掛載並共用同一份資料，容量隨檔案自動伸縮。A EBS 一次通常只掛在一台 EC2；C Glacier 是封存儲存；D RDS 是資料庫，不是共享檔案系統。

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="某團隊想盡量採用「無伺服器（serverless）」架構，讓 AWS 負責底層伺服器的佈建與擴充，自己專注在程式邏輯。下列哪兩項屬於無伺服器服務？（選兩項）"
  options={[
    'AWS Lambda',
    'Amazon EC2',
    'Amazon DynamoDB',
    'Amazon EBS',
    'Amazon Lightsail',
  ]}
  answer={[0,2]}>

**正解：A、C** — AWS Lambda（函式運算）與 Amazon DynamoDB（NoSQL 資料庫）都是無伺服器服務，由 AWS 自動處理底層伺服器的佈建與擴充。B EC2 與 E Lightsail 都是需使用者管理的虛擬伺服器；D EBS 是掛在 EC2 上的區塊儲存，皆非無伺服器。

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="某公司要把很少存取的法規合規記錄做長期封存，取回時可以等數分鐘到數小時，目標是儲存成本越低越好。最適合的 S3 儲存類別是哪一個？"
  options={[
    'S3 Standard',
    'S3 Glacier（封存類別）',
    'S3 Standard-IA',
    'S3 Intelligent-Tiering 的頻繁存取層',
  ]}
  answer={1}>

**正解：B** — S3 Glacier 封存類別專為極少存取、可容忍取回延遲（數分鐘到數小時）的長期封存設計，儲存成本最低，適合合規記錄。A Standard 成本高、適合頻繁存取；C Standard-IA 適合偶爾存取但要立即取回；D 頻繁存取層成本也偏高。

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="一位剛接觸雲端的開發者寫好了一個 Web 應用程式，希望只要上傳程式碼，就由 AWS 自動處理容量佈建、負載平衡、自動擴縮與健康監控等部署細節，但需要時仍能存取底層資源。最適合哪個服務？"
  options={[
    '自行在 EC2 上手動安裝與設定所有元件',
    'AWS Elastic Beanstalk',
    'AWS Lambda',
    'Amazon S3 靜態網站託管',
  ]}
  answer={1}>

**正解：B** — AWS Elastic Beanstalk 讓你只上傳程式碼，就自動處理佈建、負載平衡、自動擴縮與健康監控，同時仍可存取底層 EC2 等資源，很適合想快速部署的新手。A 手動自管違背「自動處理」的需求；C Lambda 是函式而非完整 Web 應用部署平台；D S3 只能託管靜態內容。

</Quiz>

## 第四部分　帳務、定價與支援

<Quiz
  qnum={58}
  total={65}
  question="某新創團隊剛建立 AWS 帳號，想在前 12 個月內用免費方案試用服務，同時又擔心不小心超用而被收費。團隊應該怎麼做最能符合需求？"
  options={[
    '升級到 Enterprise 支援方案，由 TAM 全程監控帳號用量',
    '了解 AWS Free Tier 有 12 個月期限型、永久免費型與試用型三種，並搭配 AWS Budgets 設定免費用量快用完時告警',
    '購買一年期的預留執行個體（RI）以鎖定最低價格',
    '使用 Spot 執行個體，因為 Spot 一律不計費',
  ]}
  answer={1}>

**正解：B** — 免費方案本身就是給新帳號試用的機制，分三類：12 個月期限型、永久免費型、短期試用型；要避免超用被收費，最直接的做法是搭配 AWS Budgets 的「零用量告警/免費方案告警」在快超額時通知。A 的 Enterprise 支援要額外付費、也不是防超用設計。C 的 RI 是承諾用量換折扣，與免費試用無關。D 錯在 Spot 仍要依市場價計費，只是較便宜，不是免費。

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="某公司有一套需要符合法規、必須將特定作業系統授權綁定到實體伺服器（可見實體插槽與核心數）的軟體，想在 AWS 上以符合「自帶授權（BYOL）」的方式部署。下列哪一種 EC2 計費／部署選項最適合？"
  options={[
    'Spot 執行個體',
    '隨需執行個體（On-Demand）',
    '專用主機（Dedicated Hosts）',
    'Savings Plans',
  ]}
  answer={2}>

**正解：C** — 專用主機（Dedicated Hosts）會提供一整台實體伺服器並讓你看得到實體插槽與核心數，正是用來滿足「授權綁實體主機、BYOL、法規合規」這類需求的選項。A 的 Spot 可能被回收、也看不到實體主機資訊。B 的隨需只是計費模式，無法滿足實體層授權綁定。D 的 Savings Plans 是折扣承諾機制，不是部署隔離方式。

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="某財務人員想要一份「每月用量與費用」的明細，內含最細到每小時、每個資源與每個標籤的成本資料，並希望能自動存進 Amazon S3、再用 Amazon Athena 或 QuickSight 做深入分析。下列哪一項工具最適合？"
  options={[
    'AWS Cost and Usage Report（CUR）',
    'AWS Pricing Calculator',
    'Cost Explorer 的預設圖表',
    'AWS Budgets',
  ]}
  answer={0}>

**正解：A** — Cost and Usage Report（CUR）提供最細緻、可到每小時／每資源／每標籤的帳務資料，並能自動投遞到 S3，供 Athena、QuickSight 或 Redshift 進一步分析，正符合財務深入分析需求。B 的 Pricing Calculator 是事前估價，不是實際帳單明細。C 的 Cost Explorer 適合視覺化趨勢，但顆粒度與原始匯出能力不及 CUR。D 的 Budgets 是設上限與告警，不產生明細報表。

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="某公司在正式環境遇到問題時，需要全年無休（24x7）的技術支援，且希望一般情況下的生產環境問題能在一小時內獲得回應，但預算有限、尚不需要專屬技術客戶經理（TAM）。下列哪一個 AWS 支援方案最符合？"
  options={[
    'Basic 支援方案',
    'Developer 支援方案',
    'Business 支援方案',
    'Enterprise 支援方案',
  ]}
  answer={2}>

**正解：C** — Business 支援方案提供 24x7 的電話、聊天與案件支援，生產環境中斷等情況可達一小時級的回應時間，且不含專屬 TAM，正好對應「要正式環境支援但預算有限、暫不需 TAM」。A 的 Basic 不含技術案件支援。B 的 Developer 只在營業時間、且只提供一位聯絡人，不是 24x7。D 的 Enterprise 雖最完整但含 TAM、費用更高，超出本情境需求。

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="某使用者只需要幾項基本的 Trusted Advisor 檢查（例如與安全相關的核心檢查以及服務配額檢查），但不想為此額外付費升級支援方案。在預設且不升級的情況下，下列敘述何者正確？"
  options={[
    '完全不升級就無法使用任何 Trusted Advisor 檢查',
    'Basic 與 Developer 方案可使用一組核心的 Trusted Advisor 檢查（含部分安全檢查與服務配額），完整七大類全部檢查則需 Business 以上',
    '只有 Enterprise 方案才能使用任何 Trusted Advisor 檢查',
    'Trusted Advisor 僅提供成本最佳化一類檢查，與支援方案等級無關',
  ]}
  answer={1}>

**正解：B** — Trusted Advisor 在 Basic 與 Developer 方案會提供一組核心檢查（包含部分安全性檢查與服務配額/服務限制檢查）；若要取得涵蓋成本最佳化、效能、安全性、容錯、服務限制、營運卓越等全部類別的完整檢查，需 Business 或 Enterprise 方案。A、C 說「完全不能用」是錯的。D 說只有成本一類也錯，Trusted Advisor 橫跨多個類別。

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="某架構師要為一個穩定、可預測、預計長期執行的工作負載選擇計費方式，希望在跨執行個體家族、跨區域都能彈性使用的同時，透過承諾一致的每小時用量（例如每小時 10 美元）換取大幅折扣。下列哪一項最符合？"
  options={[
    '隨需執行個體（On-Demand）',
    'Spot 執行個體',
    'Savings Plans',
    '專用主機（Dedicated Hosts）',
  ]}
  answer={2}>

**正解：C** — Savings Plans 讓你承諾一段期間內一致的每小時花費（例如每小時 10 美元），以換取相對隨需的大幅折扣，其中 Compute Savings Plans 還能跨執行個體家族與跨區域彈性套用，正好對應「穩定可預測又要彈性」的需求。A 的隨需沒有折扣。B 的 Spot 便宜但會被回收，不適合穩定長跑。D 的專用主機是實體隔離與授權需求，不是折扣承諾機制。

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="某企業的集團底下有多個部門，各自擁有自己的 AWS 帳號。管理層希望能在不影響各部門獨立運作的前提下，統一管理所有帳號、集中控管存取與套用組織層級政策（例如服務控制政策 SCP）。下列哪一項服務最適合作為基礎？"
  options={[
    'AWS Cost Explorer',
    'AWS Organizations',
    'AWS Trusted Advisor',
    'AWS Pricing Calculator',
  ]}
  answer={1}>

**正解：B** — AWS Organizations 可集中管理多個帳號、建立組織單位（OU）、套用服務控制政策（SCP）並啟用整合帳單，同時讓各部門帳號保有獨立運作，正是多帳號集中治理的基礎服務。A 的 Cost Explorer 僅做成本視覺化分析。C 的 Trusted Advisor 做最佳實務檢查，不管帳號治理。D 的 Pricing Calculator 只是事前估價工具。

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="關於 AWS 的帳務工具與支援方案，下列哪兩項敘述正確？（選兩項）"
  options={[
    'AWS Pricing Calculator 可在實際部署前估算架構的預估每月費用，協助事先規劃預算',
    'AWS Budgets 可依成本或用量設定門檻，並在接近或超過門檻時發送告警通知',
    'Basic 支援方案包含全年無休的技術案件支援與一小時回應時間',
    'Cost and Usage Report（CUR）只能顯示即時餘額，無法匯出到 Amazon S3',
    '只有 Enterprise 支援方案才能存取 AWS Trusted Advisor 的任何檢查',
  ]}
  answer={[0,1]}>

**正解：A、B** — A 正確，Pricing Calculator 是部署前的估價規劃工具。B 正確，Budgets 可依成本或用量設門檻並在接近/超過時告警。C 錯，Basic 不含技術案件支援，更沒有一小時回應。D 錯，CUR 提供最細緻帳務明細且可自動投遞到 S3 供分析。E 錯，Trusted Advisor 在 Basic/Developer 就能用一組核心檢查，並非 Enterprise 專屬。

</Quiz>

</ExamMode>

---

👉 回去複習：[CLF 核心名詞閃卡](./clf-flashcards.md)　·　想再練一份？回 [CLF 綜合模擬考（第一份）](./clf-mock-exam.md)
