/**
 * SafePride × Vespa 3D — 出櫃前與家人模擬對話核心模組
 * 離線可用，所有演練進度、草稿與試水溫紀錄僅儲存於本機 localStorage。
 */

const STORAGE_KEY = "safepride_comingout_v1";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function copyText(text, okMsg, showToast) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
      return;
    }
  } catch {
    // fallback below
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(okMsg);
  } catch {
    showToast("請手動選取文字複製");
  }
  document.body.removeChild(ta);
}

/* ==================== 5 位台灣家庭真實感模擬對話對象 ==================== */
export const CO_SCENARIOS = {
  mom: {
    key: "mom",
    glyph: "媽",
    shortName: "媽媽",
    name: "媽媽・關心但傳統",
    scene: "週日晚上飯後一起洗碗",
    translatorTarget: "traditional_parents",
    recommendedSpotId: "seed-parent-hotline-cafe",
    recommendedSpotLabel: "古亭・羅斯福路靜謐咖啡帶",
    startTemp: 45,
    startBoundary: 65,
    pauseLine: "媽，我看得出你現在很驚訝也很擔心，我們先去客廳喝口水休息一下，明天有空再慢慢聊好嗎？",
    turns: [
      {
        partnerLine: "「你是不是最近課業或打工壓力太大，還沒遇到對的異性而已？不要亂想啦。」",
        choices: [
          {
            tag: "同理＋澄清框架",
            text: "「媽，我知道你是擔心我只是迷惘或太累才這樣說。但這件事我想了好幾年，不是一時壓力，我是認真覺得這樣最真實。」",
            deltaTemp: 18,
            deltaBoundary: 14,
            reply: "「（把水關小，嘆口氣）你真的想了這麼久喔⋯⋯那你這樣在外面會不會很辛苦？」",
            coach: "先接住媽媽「擔心你」的善意來降低防衛，再溫和且堅定地澄清「這不是一時衝動」，成功把話題拉回真正的關心。"
          },
          {
            tag: "情緒反擊",
            text: "「媽你根本不懂，不要每次都否定我的感受！」",
            deltaTemp: -15,
            deltaBoundary: 4,
            reply: "「我哪有否定你！我還不是為你好，你怎麼說話這麼衝⋯⋯」",
            coach: "直接說「你不懂」會讓對方覺得被指責，防衛心立刻拉高，對話容易偏離原本想表達的信任。"
          },
          {
            tag: "退縮吞回",
            text: "「好啦好啦，可能真的是我最近太累了，當我沒說。」",
            deltaTemp: -4,
            deltaBoundary: -20,
            reply: "「對嘛，早點休息不要胡思亂想，下週記得回家吃飯。」",
            coach: "這是典型的「門把效應退縮」——為了當下不吵架而否定自己，短期平靜，但長期會拉低自我界線並加深孤單。"
          }
        ]
      },
      {
        partnerLine: "「可是⋯⋯我怕你以後老了一個人生病沒人照顧，親戚如果問起來我怎麼回答？」",
        choices: [
          {
            tag: "穩定幸福框架",
            text: "「媽我懂你的擔心。台灣現在也能合法結婚、簽醫療同意書了，我有在好好規劃未來跟存錢，一樣可以有人互相扶持。」",
            deltaTemp: 20,
            deltaBoundary: 12,
            reply: "「原來現在醫院都可以簽同意書了喔⋯⋯你有替以後打算，媽媽比較放心一點。」",
            coach: "把抽象焦慮轉成父母聽得懂的具體保障（醫療、存錢、互相照顧），是降低傳統長輩恐慌最有效的方法。"
          },
          {
            tag: "邏輯辯論",
            text: "「現在異性戀離婚率也這麼高，結婚又不一定有人照顧！」",
            deltaTemp: -10,
            deltaBoundary: 2,
            reply: "「你幹嘛扯別人，我是在擔心你耶！」",
            coach: "道理雖然沒錯，但在對方焦慮時反駁邏輯，會讓媽媽感覺「你沒有聽進我的擔心」。"
          },
          {
            tag: "低頭沉默",
            text: "「（低頭擦碗不說話，空氣安靜下來）」",
            deltaTemp: -6,
            deltaBoundary: -8,
            reply: "「你看，連你自己都答不出來對不對⋯⋯」",
            coach: "過長的沉默會讓對方把未知往最壞的方向想像。就算還沒想好細節，也可以先說「我會好好照顧自己」。"
          }
        ]
      },
      {
        partnerLine: "「唉，我腦袋有點亂，不知道怎麼一下接受這麼多事情⋯⋯」",
        choices: [
          {
            tag: "緩衝留白框架",
            text: "「媽，你完全不用今天馬上理解或表態！我存了一篇給爸媽看的小介紹，你慢慢看就好，我們永遠是家人。」",
            deltaTemp: 22,
            deltaBoundary: 10,
            reply: "「謝謝你體諒媽媽⋯⋯那你傳給我，我晚上慢慢看。早點去睡吧。」",
            coach: "完美示範！把消化時間還給對方，同時守住彼此是家人的連結，搭配「長輩轉譯包」最能延續後續善意。"
          },
          {
            tag: "逼問表態",
            text: "「那你現在到底是支持還是反對？給我一個明確答案。」",
            deltaTemp: -18,
            deltaBoundary: -4,
            reply: "「你現在一定要逼我馬上表態嗎？我需要時間消化不行嗎！」",
            coach: "對方情緒過載時要求立刻給答案，最容易逼出傷人的氣話。剛說出口時，對方需要的是緩衝空間。"
          },
          {
            tag: "匆忙回房",
            text: "「沒關係那我先回房間了。」",
            deltaTemp: 2,
            deltaBoundary: 0,
            reply: "「嗯⋯⋯好，晚安。」",
            coach: "適時暫停保護彼此是好的，若能多留一句「不用急著回答，我很愛你」會讓關係更安穩。"
          }
        ]
      }
    ]
  },
  dad: {
    key: "dad",
    glyph: "爸",
    shortName: "爸爸",
    name: "爸爸・沉默重視面子",
    scene: "客廳電視新聞播完的安靜空檔",
    translatorTarget: "quiet_dad",
    recommendedSpotId: "seed-pccu-counseling",
    recommendedSpotLabel: "文化大學學生諮商中心（大孝館 205）",
    startTemp: 38,
    startBoundary: 65,
    pauseLine: "爸，我知道你需要時間消化，今天先聊到這裡沒關係，我永遠尊重你，有想問的隨時跟我說。",
    turns: [
      {
        partnerLine: "「（沉默了三十秒，看著電視）⋯⋯這件事我們家裡知道就好，千萬不要跟親戚或鄰居講。」",
        choices: [
          {
            tag: "顧慮步調框架",
            text: "「爸，我懂你在乎家人的感受，我先告訴你，是因為你對我很重要。對外要不要說，我都會尊重跟你們一起討論。」",
            deltaTemp: 20,
            deltaBoundary: 10,
            reply: "「（點點頭，眉頭鬆開一點）⋯⋯你有想到家裡就好。」",
            coach: "父親的第一反應常是在保護家庭免於外部壓力。先肯定他的重要，再把「對外節奏」一起協商，防衛會立刻下降。"
          },
          {
            tag: "直接衝撞",
            text: "「為什麼不能講？我又沒有做錯事，憑什麼要躲躲藏藏！」",
            deltaTemp: -15,
            deltaBoundary: 4,
            reply: "「我說不要講就是不要講，你要讓大家在背後指指點點嗎！」",
            coach: "直接否定父親對社會眼光的顧慮，很容易踩中他的保護欲與面子防衛，導致對話卡死。"
          },
          {
            tag: "敷衍帶過",
            text: "「喔，好。」",
            deltaTemp: -3,
            deltaBoundary: -12,
            reply: "「（繼續低頭轉台，不再開口）」",
            coach: "雖然避開衝突，但也錯過了傳達「我是因為信任你才告訴你」的連結機會。"
          }
        ]
      },
      {
        partnerLine: "「那你在學校跟以後工作，別人會不會對你怎樣？生活靠自己沒問題嗎？」",
        choices: [
          {
            tag: "務實穩定框架",
            text: "「爸你放心，我把課業跟實習都顧得很穩，學校也尊重多元。未來我有自己的規劃與儲蓄，不會讓你跟媽操心。」",
            deltaTemp: 22,
            deltaBoundary: 12,
            reply: "「嗯，最重要的就是把日子過穩、靠自己站得住腳。」",
            coach: "台灣父親常用關心「學業、工作與經濟」來表達愛。用務實穩定的狀態回應，最能讓爸爸安心。"
          },
          {
            tag: "放大外界焦慮",
            text: "「唉呀現在社會還是有很多偏見啊，有時候真的蠻累的。」",
            deltaTemp: -9,
            deltaBoundary: 2,
            reply: "「你看吧！我就說這條路很難走！」",
            coach: "在剛坦白當下過度放大外部阻力，會加劇父親「走這條路很辛苦」的擔憂與反對。"
          },
          {
            tag: "倉促轉開話題",
            text: "「不聊這個了，明天不是要去看牙醫嗎？」",
            deltaTemp: -4,
            deltaBoundary: -6,
            reply: "「⋯⋯嗯，明天早上九點。」",
            coach: "太快切換話題會留下未解的懸念，哪怕簡短說一句「我會顧好自己」都會更踏實。"
          }
        ]
      },
      {
        partnerLine: "「好啦，這件事我知道了。今天先這樣，早點去休息。」",
        choices: [
          {
            tag: "愛與留白結尾",
            text: "「謝謝爸願意聽我說。不管怎樣我永遠是你的小孩，以後想多了解的話，我有整理資料，想看隨時跟我拿。」",
            deltaTemp: 19,
            deltaBoundary: 12,
            reply: "「（拍拍你的肩膀）⋯⋯好啦，去喝杯溫水早點睡。」",
            coach: "對不善言辭的父親而言，「願意聽完」本身就是極大的接納。留下一句肯定親情的話，是最穩的句點。"
          },
          {
            tag: "追問祝福",
            text: "「爸，那你真的能接受嗎？你怎麼都不說一句支持我的話？」",
            deltaTemp: -13,
            deltaBoundary: -3,
            reply: "「我都要時間消化啊，你急什麼。」",
            coach: "父親通常需要安靜沉澱來更新認知，不逼迫當場表態能為後續關係保留最大空間。"
          },
          {
            tag: "默默回房",
            text: "「好，晚安。」",
            deltaTemp: 5,
            deltaBoundary: 0,
            reply: "「晚安。」",
            coach: "平穩收尾很不錯，若補上一句「謝謝你聽我說」會更有溫度。"
          }
        ]
      }
    ]
  },
  grandma: {
    key: "grandma",
    glyph: "嬤",
    shortName: "阿嬤",
    name: "阿嬤／長輩・催婚關懷",
    scene: "過年圍爐端水果進廚房",
    translatorTarget: "elder_grandparent",
    recommendedSpotId: "seed-shilin-mrt",
    recommendedSpotLabel: "捷運士林站明亮站體與商圈",
    startTemp: 40,
    startBoundary: 65,
    pauseLine: "阿嬤，我們先吃水果休息一下啦，你不要想太多，我過得很好、最愛你了。",
    turns: [
      {
        partnerLine: "「阿乖，大三了什麼時候帶對象回來給阿嬤看？旁邊阿姨的孫子都訂婚了捏。」",
        choices: [
          {
            tag: "溫柔破題",
            text: "「阿嬤，其實我有喜歡的人，不過是跟我一樣的性別。我一直都很珍惜跟你分享我的生活。」",
            deltaTemp: 12,
            deltaBoundary: 18,
            reply: "「（停頓一下，把切好的蓮霧放盤子）⋯⋯啥？跟一樣的喔，阿嬤以前比較少聽過這個啦。」",
            coach: "用最簡單直白的日常語氣說出實話，不塞太多名詞，長輩反而比較容易聽見你的真心。"
          },
          {
            tag: "幽默緩衝",
            text: "「阿嬤先吃蓮霧啦！我現在還想先把書唸好，不過如果未來我帶一個對我很好的人回來，你會歡迎嗎？」",
            deltaTemp: 18,
            deltaBoundary: 8,
            reply: "「（笑出來）只要人善良、不會欺負你，阿嬤都煮好吃的給他吃啦。」",
            coach: "如果不急著當下出櫃，用「試水溫」句型確認長輩最在乎的價值（善良、對你好），非常聰明且低風險。"
          },
          {
            tag: "硬碰硬回嘴",
            text: "「阿嬤不要再催了啦，現在時代不一樣了！」",
            deltaTemp: -12,
            deltaBoundary: 4,
            reply: "「阿嬤也只是關心你嘛，幹嘛那麼兇。」",
            coach: "長輩催婚往往是表達關心的方式，直接頂撞會讓溫馨的相處氣氛變僵。"
          }
        ]
      },
      {
        partnerLine: "「兩個一樣性別要怎麼過日子？以後沒生小孩老了怎麼辦？」",
        choices: [
          {
            tag: "日常畫面轉譯",
            text: "「就跟你和阿公以前一樣，一起上班、煮飯、互相照顧啊！台灣現在也能登記結婚，只要兩個人過得幸福安穩就好了。」",
            deltaTemp: 22,
            deltaBoundary: 14,
            reply: "「喔⋯⋯也能一起煮飯、互相顧身體喔。其實日子過得平安最重要。」",
            coach: "把伴侶關係翻譯成長輩最熟悉的畫面（一起吃飯、互相照顧），比講法條更容易觸動長輩的同理心。"
          },
          {
            tag: "硬講性別理論",
            text: "「阿嬤你這叫傳統異性戀霸權，生小孩也不是人生唯一價值！」",
            deltaTemp: -16,
            deltaBoundary: 6,
            reply: "「講那些聽不懂的詞，阿嬤講不過你啦。」",
            coach: "對長輩丟出艱深學術名詞只會拉大世代距離，用生活語言溝通才是最有效的橋樑。"
          },
          {
            tag: "順口敷衍",
            text: "「以後再說啦，說不定之後就變了。」",
            deltaTemp: 0,
            deltaBoundary: -18,
            reply: "「喔，那阿嬤再等等看。」",
            coach: "為了安撫而暗示「之後可能會變」，容易讓長輩抱持錯誤期待，未來反而更難再次溝通。"
          }
        ]
      },
      {
        partnerLine: "「阿嬤年紀大看不懂啦，只希望你在外面不要受委屈、平安健康就好。」",
        choices: [
          {
            tag: "收下祝福＋陪伴",
            text: "「謝謝阿嬤這麼疼我！我現在有很照顧自己的朋友跟生活，一定不會受委屈，假日有空常回來陪你。」",
            deltaTemp: 24,
            deltaBoundary: 12,
            reply: "「（笑著塞一顆橘子到你手裡）好啦乖孫，吃飽再去客廳。」",
            coach: "把焦點回到跨世代共通的愛與平安，這場對話已經拿到最好的結果！"
          },
          {
            tag: "過度道歉",
            text: "「對不起阿嬤，讓你失望了⋯⋯」",
            deltaTemp: -3,
            deltaBoundary: -16,
            reply: "「傻孩子，幹嘛一直說對不起，又沒做壞事。」",
            coach: "你不需要為自己真實的樣子道歉，溫柔而自信地接受長輩的關心就是最美的互動。"
          },
          {
            tag: "安靜點頭",
            text: "「嗯，我知道了，我端水果出去。」",
            deltaTemp: 8,
            deltaBoundary: 4,
            reply: "「好，小心燙喔。」",
            coach: "和平溫柔的收尾，若能再說一句「謝謝阿嬤疼我」會更暖。"
          }
        ]
      }
    ]
  },
  sibling: {
    key: "sibling",
    glyph: "姊",
    shortName: "姊姊",
    name: "姊姊／手足・先找盟友",
    scene: "晚上一起出門買宵夜散步",
    translatorTarget: "sibling_friend",
    recommendedSpotId: "seed-gin-gin",
    recommendedSpotLabel: "晶晶書庫（公館多元性別獨立書店）",
    startTemp: 68,
    startBoundary: 75,
    pauseLine: "姊，我先深呼吸一下，謝謝你願意聽我說，我們邊走邊吃再慢慢聊。",
    turns: [
      {
        partnerLine: "「欸你最近怪怪的，手機一直藏，是不是交對象了不想跟我說？」",
        choices: [
          {
            tag: "信任坦白",
            text: "「被你發現了⋯⋯其實我想第一個告訴你，我喜歡的對象跟我同性別，一直怕你不自在才有點猶豫。」",
            deltaTemp: 18,
            deltaBoundary: 16,
            reply: "「（愣兩秒後笑出來）靠腰我還以為你欠錢勒！謝謝你第一個跟我講啦。」",
            coach: "手足往往是最容易建立同盟的對象！先從兄弟姊妹獲得支持，能大幅降低獨自面對父母的壓力。"
          },
          {
            tag: "先測風向",
            text: "「如果我說，我未來帶回家的伴侶跟我同性別，你會覺得很怪嗎？」",
            deltaTemp: 12,
            deltaBoundary: 10,
            reply: "「完全不會啊，你開心比較重要。欸你認真的喔？」",
            coach: "用假設句測試安全感非常穩健，確認對方接納後再順勢說出真相也很自然。"
          },
          {
            tag: "防衛回絕",
            text: "「少管我的手機啦，沒什麼好講的。」",
            deltaTemp: -10,
            deltaBoundary: 4,
            reply: "「喔⋯⋯好啦，我是關心你而已。」",
            coach: "若你還沒準備好說完全可以設立界線，但稍微放軟語氣才不會推開可能的支持者。"
          }
        ]
      },
      {
        partnerLine: "「那爸媽那邊你有打算什麼時候說嗎？需要我幫你探探口風嗎？」",
        choices: [
          {
            tag: "劃清保密界線",
            text: "「超謝謝你！但千萬先幫我保密，等我自己準備好了再一起討論怎麼跟爸媽說，不要提前講喔。」",
            deltaTemp: 14,
            deltaBoundary: 18,
            reply: "「絕對守口如瓶！你的節奏你自己決定，要我當軍師隨時叫我。」",
            coach: "非常關鍵的界線練習！出櫃的決定權與時機永遠在你手上，清楚說出「請先保密」能防止好意變調。"
          },
          {
            tag: "請她先試水溫",
            text: "「如果你平常跟爸媽看電視有遇到相關新聞，可以順口幫我觀察看看他們的態度，我再決定要不要講。」",
            deltaTemp: 16,
            deltaBoundary: 10,
            reply: "「這招讚耶！包在我身上，下次吃飯幫你聽一下。」",
            coach: "讓盟友協助觀察家庭氣候，能有效蒐集「試水溫」資訊，把風險降到最低。"
          },
          {
            tag: "丟給對方決定",
            text: "「看你啊，不然你直接先幫我跟媽講好了？」",
            deltaTemp: -6,
            deltaBoundary: -14,
            reply: "「這樣好嗎？我覺得這種事還是你自己說比較好耶⋯⋯」",
            coach: "把出櫃的責任完全交給手足，不但會讓手足壓力過大，也可能讓你失去掌控對話節奏的主動權。"
          }
        ]
      },
      {
        partnerLine: "「要不要先約好，之後跟爸媽聊的時候我在客廳當你的神隊友幫你緩頰？」",
        choices: [
          {
            tag: "建立安全暗號",
            text: "「太棒了！那我們約好，如果氣氛變太緊繃，我就去倒水，你幫我切一句『先吃水果休息一下』！」",
            deltaTemp: 18,
            deltaBoundary: 14,
            reply: "「成交！到時候我一定馬上救援，我們去買鹹酥雞慶祝一下！」",
            coach: "提前設計「安全暫停暗號」，等同替正式出櫃加裝一道安全氣囊，非常有實戰價值！"
          },
          {
            tag: "自己主導留備案",
            text: "「我想先單獨跟他們講，但當天你幫我把手機開著，我講完立刻打給你陪我去走走。」",
            deltaTemp: 14,
            deltaBoundary: 14,
            reply: "「沒問題，那天我手機開最大聲等你電話！」",
            coach: "尊重自己想親自對話的節奏，同時預留事後接應的退路，是很成熟的做法。"
          },
          {
            tag: "怕麻煩拒絕",
            text: "「不用啦，我不想連累你一起被罵。」",
            deltaTemp: 2,
            deltaBoundary: -6,
            reply: "「傻瓜，我們是一家人啊，有需要別跟我客氣。」",
            coach: "允許信任的人陪伴你，不需要把所有的情緒重量都扛在一個人身上。"
          }
        ]
      }
    ]
  },
  friend: {
    key: "friend",
    glyph: "友",
    shortName: "摯友",
    name: "摯友／室友・安全後盾",
    scene: "華岡或古亭咖啡廳靠窗座位",
    translatorTarget: "sibling_friend",
    recommendedSpotId: "seed-ximen-redhouse",
    recommendedSpotLabel: "西門紅樓南廣場・彩虹友善聚落",
    startTemp: 65,
    startBoundary: 75,
    pauseLine: "謝謝你聽我講這麼多，我先喝口咖啡整理一下心情，再繼續跟你聊。",
    turns: [
      {
        partnerLine: "「老實說我有點驚訝，我們這麼熟怎麼現在才跟我說？是不是怕我不能接受？」",
        choices: [
          {
            tag: "信任邀請框架",
            text: "「完全不是不信任你啦！是我自己也花了好久才整理好，而你是我最想第一批分享真實生活的人。」",
            deltaTemp: 20,
            deltaBoundary: 14,
            reply: "「聽你這樣講我就放心了！老實說我超感動你願意告訴我。」",
            coach: "朋友的失落常來自「以為自己不被信任」。把焦點轉成「你是我最想分享的人」，能瞬間拉近距離。"
          },
          {
            tag: "過度道歉",
            text: "「對不起啦，我怕你覺得我很怪、不想跟我當朋友了⋯⋯」",
            deltaTemp: 4,
            deltaBoundary: -14,
            reply: "「哎唷幹嘛道歉啦！我們認識這麼久，你這樣講我會心疼耶。」",
            coach: "你沒有做錯任何事，不需要道歉。展現對友誼的信任，朋友反而會覺得更自在。"
          },
          {
            tag: "冷淡防備",
            text: "「就覺得沒什麼好講的啊。」",
            deltaTemp: -10,
            deltaBoundary: 4,
            reply: "「喔⋯⋯好吧，那不想聊也沒關係。」",
            coach: "過度防備會讓真心想支持你的朋友不知道該如何靠近。"
          }
        ]
      },
      {
        partnerLine: "「那我以後跟你相處要注意什麼？目前哪些人知道、哪些人要幫你保密？」",
        choices: [
          {
            tag: "清晰隱私界線",
            text: "「你問得超貼心！目前只有你跟少數人知道，家裡跟班上還先幫我保密喔，平常用以前一樣相處就好。」",
            deltaTemp: 18,
            deltaBoundary: 18,
            reply: "「收到，絕對守口如瓶！那以後還是照樣約宵夜吐槽喔哈哈。」",
            coach: "明確交代「誰知道、誰還不知道」能有效避免朋友在無意間不小心替你出櫃（Outing）。"
          },
          {
            tag: "日常輕鬆框架",
            text: "「完全不用小心翼翼啦，我還是那個愛喝手搖、愛騎車兜風的我，只是以後多了一個能陪我聊感情的人！」",
            deltaTemp: 16,
            deltaBoundary: 12,
            reply: "「哈哈哈好喔！那快點跟我說最近有沒有喜歡誰！」",
            coach: "讓對方知道「我還是原本的我」，能最快消除彼此的小心翼翼與尷尬感。"
          },
          {
            tag: "含糊帶過",
            text: "「隨便啊，反正不要亂講就好。」",
            deltaTemp: -5,
            deltaBoundary: -4,
            reply: "「好啦⋯⋯但我還是怕不小心講錯話。」",
            coach: "朋友不清楚界線時反而容易出錯，具體說明保密範圍更能保護彼此。"
          }
        ]
      },
      {
        partnerLine: "「等你準備好跟家人講那天，要不要把我設成待命聯絡人，聊完馬上陪你去走走？」",
        choices: [
          {
            tag: "啟動安全防護網",
            text: "「太需要了！我已經把你存進『緊急聯絡人』了，聊完不管順利還是緊張，我第一個打給你，陪我下山透透氣。」",
            deltaTemp: 18,
            deltaBoundary: 12,
            reply: "「一句話！那天手機一定開最大聲，隨時載你去西門紅樓或咖啡店坐坐！」",
            coach: "把信任好友正式納入安全計畫（配合本機緊急聯絡人與友善地圖），能大幅降低出櫃當天的孤立感。"
          },
          {
            tag: "感謝並留彈性",
            text: "「謝謝你！我現在還不急著跟家裡說，想先在這裡練習對話跟紀錄家人態度，準備好了再揪你！」",
            deltaTemp: 14,
            deltaBoundary: 14,
            reply: "「完全支持你的節奏，隨時想找我彩排台詞都可以！」",
            coach: "把選擇權留在自己手上，慢慢累積準備與支持網，是最健康的出櫃節奏。"
          },
          {
            tag: "獨自硬扛",
            text: "「不用啦，這是我自己的事，我自己扛就好。」",
            deltaTemp: 0,
            deltaBoundary: -4,
            reply: "「雖然你很獨立，但真的需要的時候別硬撐喔。」",
            coach: "獨立很棒，但偶爾允許朋友陪你一段，會讓這條路輕鬆很多。"
          }
        ]
      }
    ]
  }
};

/* ==================== 轉譯器與出櫃信資料 ==================== */
const TARGET_OPENINGS = {
  traditional_parents: { label: "傳統關心型父母", open: "親愛的爸、媽：" },
  quiet_dad: { label: "沉默重面子的爸爸", open: "爸：" },
  elder_grandparent: { label: "阿嬤與長輩", open: "親愛的阿嬤：" },
  sibling_friend: { label: "手足或摯友", open: "嘿，我最信任的你：" }
};

const FEAR_DATA = {
  lonely: {
    label: "怕我老了孤單沒人照顧",
    risk: "「你們自己婚姻也不一定幸福啊，幹嘛只擔心我？」",
    safe: "「我知道你最怕我以後生病沒人照顧。台灣現在已能合法登記結婚、互簽醫療同意書，我也在努力存錢、顧好健康。」",
    why: "把情緒焦慮轉化為長輩聽得懂的「具體安全保障」（醫療、經濟、彼此照顧），對方會從恐慌轉為安心。",
    paragraph: "我知道你最掛心的，是我將來會不會孤單、生病沒人照顧。請你放心，除了伴侶性別不同外，我同樣想好好生活、存錢、照顧自己；現在法律也保障伴侶互簽醫療同意書與照顧彼此，我會讓自己過得穩穩的。"
  },
  gossip: {
    label: "怕親戚鄰居說閒話",
    risk: "「親戚愛講就給他們講啊，管別人幹嘛！」",
    safe: "「我懂你在乎家人的感受，也想保護你們。對外要不要說，我都願意跟你們一起討論節奏。」",
    why: "面對「面子與社會眼光」時，先把尊重與控制權交回彼此手中，父母才不會感覺自己被逼進死角。",
    paragraph: "我明白你一直很用心照顧這個家，也會擔心親戚朋友怎麼看。正因為我重視你們的感受，對外要不要提、什麼時候提，我完全尊重跟你們一起討論的步調，不會讓你們感到措手不及。"
  },
  phase: {
    label: "以為是一時壓力或被影響",
    risk: "「你們根本不懂就不要亂講，我本來就是這樣！」",
    safe: "「這不是一時衝動，其實我想了很久、確認了好幾年，今天想讓你知道，是因為不想對最愛的人假裝。」",
    why: "強調「長時間自我確認」與「不想在重視的人面前戴面具」，能消除誤解並展現成熟與真誠。",
    paragraph: "這並不是最近因為壓力或受誰影響才做的決定。其實過去這幾年我反覆思考與確認了很久，之所以現在想告訴你，是因為你在我生命裡很重要，我不希望每次相處都要小心翼翼地隱藏真實的自己。"
  },
  prejudice: {
    label: "怕我在社會上受委屈",
    risk: "「都是社會的問題，你一直講只會讓我更煩！」",
    safe: "「謝謝你心疼我會辛苦。現在身邊其實有很多友善的同學、老師和資源，我會好好保護自己。」",
    why: "父母說「這條路很辛苦」往往出於保護。讓他們看見你已經有支持網與照顧自己的能力，最能舒緩擔憂。",
    paragraph: "謝謝你心疼我在外面可能會遇到不友善。我也很重視自己的安全，現在學校、身邊的朋友和台灣社會都越來越友善，我也懂得保護自己與尋求協助，請你不要一個人替我背著太多擔心。"
  }
};

const FRAME_DATA = {
  love_trust: {
    label: "愛與信任框架",
    intro: "開口之前我猶豫了很久，不是因為不信任你，而是因為太在乎你的感受，怕讓你擔心。但也正因為你是我最珍惜的家人，我希望我們之間不需要隔著一層說不出口的距離。",
    closing: "無論你聽完有什麼疑問，我都願意慢慢聊。對我來說，坦白只是想邀請你走進我真實的生活，繼續做彼此最重要的人。"
  },
  stability: {
    label: "穩定與幸福框架",
    intro: "想跟你分享一個關於我近況的真心話。這幾年我在學業與生活上都努力站穩腳步，也越來越知道什麼樣的人生能讓自己感到踏實和快樂。",
    closing: "其實我對未來的期待跟大家沒有什麼不同——認真生活、照顧身體、對家人好，也希望身邊有個互相扶持的伴侶。謝謝你看見現在的我，是真的過得很好。"
  },
  buffer_letter: {
    label: "緩衝留白框架（破解門把效應）",
    intro: "選擇先用文字跟你分享，而不是在趕時間的場合匆忙開口，是因為我希望我們都能在沒有壓力的狀態下慢慢讀這件事，不必急著在幾分鐘內消化所有情緒。",
    closing: "最後想特別說一聲：你完全不需要現在就給我任何答案！如果覺得驚訝或一時不知道怎麼回應，都非常正常。我有整理一篇給家人的溫柔小百科，等你準備好了我們再慢慢聊。"
  }
};

const DEFAULT_LOGS = [
  {
    id: "co-log-1",
    date: "2026-11-18",
    target: "媽媽",
    topic: "影視作品",
    score: 3,
    note: "一起聊到《關於我和鬼變成家人的那件事》，媽媽說故事很感人，沒有表現出排斥。"
  },
  {
    id: "co-log-2",
    date: "2026-12-02",
    target: "姊姊",
    topic: "身邊朋友故事",
    score: 5,
    note: "提到班上同學跟同性伴侶租房互相照顧，姊姊說兩個人開心最重要。"
  },
  {
    id: "co-log-3",
    date: "2026-12-16",
    target: "爸爸",
    topic: "新聞與婚姻議題",
    score: 3,
    note: "新聞播到伴侶醫療同意書，爸爸安靜聽完只說「現在社會法律都有規定了啦」。"
  }
];

const DEFAULT_CO_STATE = {
  completedPersonas: [],
  blindMode: false,
  letterDraft: "",
  translator: {
    target: "traditional_parents",
    fear: "lonely",
    frame: "love_trust",
    tone: 2
  },
  readiness: {
    support: 7,
    independence: 6,
    trust: 7,
    emotion: 7
  },
  probeLogs: DEFAULT_LOGS,
  safety: {
    checkContact: true,
    checkPause: true,
    checkPlace: false,
    checkSelfcare: false
  }
};

function loadCoState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CO_STATE);
    const p = JSON.parse(raw);
    return {
      completedPersonas: Array.isArray(p.completedPersonas) ? p.completedPersonas : [],
      blindMode: Boolean(p.blindMode),
      letterDraft: typeof p.letterDraft === "string" ? p.letterDraft : "",
      translator: { ...DEFAULT_CO_STATE.translator, ...(p.translator || {}) },
      readiness: { ...DEFAULT_CO_STATE.readiness, ...(p.readiness || {}) },
      probeLogs: Array.isArray(p.probeLogs) ? p.probeLogs : structuredClone(DEFAULT_LOGS),
      safety: { ...DEFAULT_CO_STATE.safety, ...(p.safety || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_CO_STATE);
  }
}

function saveCoState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function computeReadinessPct(r) {
  const sum = (Number(r.support) || 0) + (Number(r.independence) || 0) + (Number(r.trust) || 0) + (Number(r.emotion) || 0);
  return Math.round((sum / 40) * 100);
}

export function getComingOutSummary() {
  const s = loadCoState();
  return {
    completedCount: s.completedPersonas.length,
    totalPersonas: Object.keys(CO_SCENARIOS).length,
    readinessPct: computeReadinessPct(s.readiness)
  };
}

/* ==================== 5 維度 NVC＋框架語意分析器 ==================== */
function analyzeCustomReply(text, sc) {
  const hasEmpathy = /(懂|理解|擔心|在乎|謝謝|辛苦|重要|愛|體諒|心疼)/.test(text);
  const hasStability = /(穩定|工作|照顧|安全|健康|存錢|結婚|同意書|生活|醫院|經濟|規劃)/.test(text);
  const hasBuffer = /(時間|慢慢|不急|休息|消化|資料|之後|改天|喝水|冷靜)/.test(text);
  const hasBoundary = /(真實|認真|想了很久|不是一時|一直都是|做自己|不會改變|保密|節奏|我決定)/.test(text);
  const hasAttack = /(煩|閉嘴|不要管|不懂|隨便|干你|吵架|討厭|情緒勒索|神經)/.test(text);

  const hits = [];
  if (hasEmpathy) hits.push("同理接住");
  if (hasStability) hits.push("穩定生活感");
  if (hasBuffer) hits.push("緩衝留白");
  if (hasBoundary) hits.push("堅定自我");

  if (hasAttack) {
    return {
      tag: "衝突升溫提醒",
      deltaTemp: -14,
      deltaBoundary: 2,
      reply: `「${sc.shortName}停了一下：你這樣講話讓我很難跟你好好溝通下去⋯⋯」`,
      coach: "偵測到較強硬的情緒字眼，對方容易把焦點轉向「你的態度」而忽略你的真心。試著先加上「我知道你是擔心我」做緩衝。"
    };
  }

  if (hits.length >= 2) {
    return {
      tag: hits.join("＋"),
      deltaTemp: 18,
      deltaBoundary: 14,
      reply: `「${sc.shortName}稍微放軟語氣：謝謝你願意這麼認真、也顧慮到我的感受⋯⋯我需要一點時間消化，但我有聽進去。」`,
      coach: `很完整的回應！你同時結合了「${hits.join("、")}」，既守住了自我真實，又有效降低了對方的防衛。`
    };
  }

  if (hasEmpathy) {
    return {
      tag: "同理接住",
      deltaTemp: 14,
      deltaBoundary: 6,
      reply: "「我確實是很擔心你啦⋯⋯既然你這麼認真，你繼續說說看你的想法。」",
      coach: "溫暖的開場！先接住對方背後的善意，能快速軟化防衛心。下一句可以補上自己的真實感受或緩衝空間。"
    };
  }

  if (hasStability) {
    return {
      tag: "穩定生活感",
      deltaTemp: 15,
      deltaBoundary: 10,
      reply: "「聽起來你真的有替以後做打算⋯⋯知道你能顧好自己，我稍微放心一點。」",
      coach: "用具體穩定的生活藍圖回應焦慮，長輩通常會感覺踏實很多！"
    };
  }

  if (hasBuffer) {
    return {
      tag: "緩衝留白",
      deltaTemp: 12,
      deltaBoundary: 8,
      reply: "「好，謝謝你沒有逼我立刻表態，我晚上慢慢想一想。」",
      coach: "你成功留住了時間緩衝，能大幅避免在情緒高點說出傷人的氣話。"
    };
  }

  if (hasBoundary) {
    return {
      tag: "堅定自我",
      deltaTemp: 6,
      deltaBoundary: 15,
      reply: "「嗯⋯⋯我聽出來你是真的很認真了，雖然我還是有點意外。」",
      coach: "你清楚守住了自己的真實與界線！若再補上一句「我知道你是在乎我的」，溫度會升得更穩。"
    };
  }

  return {
    tag: "自訂練習回覆",
    deltaTemp: 6,
    deltaBoundary: 6,
    reply: "「嗯⋯⋯我聽到了，雖然還是需要一點時間想，但我知道你是認真想跟我說。」",
    coach: "勇敢開口說出自己的話本身就很棒！下次試著加入「我知道你擔心（同理）」或「你不用今天馬上答覆（緩衝）」效果會更好。"
  };
}

function buildLetterText(tr) {
  const target = TARGET_OPENINGS[tr.target] || TARGET_OPENINGS.traditional_parents;
  const fear = FEAR_DATA[tr.fear] || FEAR_DATA.lonely;
  const frame = FRAME_DATA[tr.frame] || FRAME_DATA.love_trust;

  let core = "其實，我喜歡的對象是同性，這是我真實且穩定的一部分。";
  if (Number(tr.tone) === 1) {
    core = "其實一直有件事想慢慢跟你分享——關於感情，我更心動、想走下去的對象，是跟我一樣的同性。";
  } else if (Number(tr.tone) === 3) {
    core = "我想很誠實且鄭重地告訴你，我的性傾向是同性。這份自我認同讓我學會更認識自己，也更珍惜身邊真正愛我的人。";
  }

  return `${target.open}\n\n${frame.intro}\n\n${core}\n\n${fear.paragraph}\n\n${frame.closing}`;
}

export function initComingOutModule({
  onNavigateMap,
  onPlanRouteToSpot,
  onSwitchView,
  renderVespaSvg,
  onReward,
  onUnlockBadge,
  onProgressChange,
  showToast,
  openModal
}) {
  const state = loadCoState();
  let activePersona = "mom";
  let turnIndex = 0;
  let temp = CO_SCENARIOS.mom.startTemp;
  let boundary = CO_SCENARIOS.mom.startBoundary;
  let finished = false;
  let typingTimer = 0;
  let isBusy = false;
  let transcript = [];
  let logFilter = "全部";
  let currentVespaBuild = null;

  const $ = (id) => document.getElementById(id);

  function syncFusionSpotInfo() {
    const sc = CO_SCENARIOS[activePersona];
    const nameEl = $("co-fusion-spot-name");
    const descEl = $("co-fusion-spot-desc");
    if (nameEl) nameEl.textContent = sc.recommendedSpotLabel || "友善亮燈據點";
    if (descEl) descEl.textContent = `推薦給「${sc.shortName}」對話後深談或退路散心`;
  }

  function syncVespaCard(build) {
    if (!build) return;
    currentVespaBuild = build;
    const barEl = $("co-fusion-livery-bar");
    const artEl = $("co-fusion-vespa-svg");
    const modelEl = $("co-fusion-vespa-model");
    const plateEl = $("co-fusion-vespa-plate");
    if (barEl) barEl.style.background = build.liveryCss;
    if (artEl && typeof renderVespaSvg === "function") {
      artEl.innerHTML = renderVespaSvg(build.liveryColors, 34);
    }
    if (modelEl) modelEl.textContent = `${build.modelShort} · ${build.liveryShort}`;
    if (plateEl) plateEl.textContent = build.plate;
    syncFusionSpotInfo();
  }

  /* ---------------- 子分頁切換 ---------------- */
  function switchSubTab(name) {
    document.querySelectorAll("#co-subtab-bar .co-subtab").forEach((btn) => {
      const on = btn.dataset.cotab === name;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll(".co-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `co-panel-${name}`);
    });
  }

  document.querySelectorAll("#co-subtab-bar .co-subtab").forEach((btn) => {
    btn.addEventListener("click", () => switchSubTab(btn.dataset.cotab));
  });

  /* ---------------- 子頁 A：模擬對話室 ---------------- */
  function renderPersonaTabs() {
    const wrap = $("co-persona-list");
    if (!wrap) return;
    wrap.innerHTML = Object.values(CO_SCENARIOS).map((sc) => {
      const done = state.completedPersonas.includes(sc.key);
      const act = sc.key === activePersona ? "active" : "";
      return `<button type="button" class="co-persona-btn ${act}" data-persona="${sc.key}">
        <span class="co-glyph">${escapeHtml(sc.glyph)}</span>
        <span class="co-pmeta">
          <strong>${escapeHtml(sc.shortName)}${done ? ' <i class="co-done-dot" aria-label="已完成演練"></i>' : ""}</strong>
          <small>${escapeHtml(sc.name.split("・")[1] || "")}</small>
        </span>
      </button>`;
    }).join("");

    wrap.querySelectorAll(".co-persona-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePersona = btn.dataset.persona;
        resetSimulator();
      });
    });
  }

  function tempStatusLabel(t) {
    if (t < 45) return { text: "緊繃防衛", cls: "cool" };
    if (t < 70) return { text: "消化思考", cls: "warm" };
    return { text: "願意傾聽", cls: "safe" };
  }

  function updateMeters() {
    const sc = CO_SCENARIOS[activePersona];
    const tInfo = tempStatusLabel(temp);
    const tFill = $("co-temp-fill");
    const tVal = $("co-temp-val");
    const tTag = $("co-temp-state");
    const bFill = $("co-boundary-fill");
    const bVal = $("co-boundary-val");
    const turnEl = $("co-turn-indicator");

    if (tFill) {
      tFill.style.width = `${temp}%`;
      tFill.className = `co-meter-fill ${tInfo.cls}`;
    }
    if (tVal) tVal.textContent = `${temp}°C`;
    if (tTag) {
      tTag.textContent = tInfo.text;
      tTag.className = `co-temp-chip ${tInfo.cls}`;
    }
    if (bFill) bFill.style.width = `${boundary}%`;
    if (bVal) bVal.textContent = `${boundary}%`;
    if (turnEl) {
      turnEl.textContent = finished
        ? "演練完成"
        : `第 ${Math.min(turnIndex + 1, sc.turns.length)} / ${sc.turns.length} 回合`;
    }
  }

  function appendBubble(role, sender, text) {
    const log = $("co-chat-log");
    if (!log) return;
    const div = document.createElement("div");
    div.className = `co-bubble ${role}`;
    div.innerHTML = `<span class="co-sender">${escapeHtml(sender)}</span><p>${escapeHtml(text)}</p>`;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function showTypingBubble(sender) {
    const log = $("co-chat-log");
    if (!log) return null;
    const div = document.createElement("div");
    div.className = "co-bubble partner co-typing";
    div.innerHTML = `<span class="co-sender">${escapeHtml(sender)}</span><div class="co-dots" aria-label="對方正在思考回應"><i></i><i></i><i></i></div>`;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function renderCoach(tag, dTemp, dBound, text) {
    const box = $("co-coach-body");
    if (!box) return;
    const tSign = dTemp >= 0 ? `+${dTemp}°C` : `${dTemp}°C`;
    const bSign = dBound >= 0 ? `+${dBound}%` : `${dBound}%`;
    const tCls = dTemp >= 0 ? "pos" : "neg";
    const bCls = dBound >= 0 ? "pos" : "neg";
    box.innerHTML = `
      <div class="co-coach-deltas">
        <span class="co-dchip ${tCls}">安心度 ${tSign}</span>
        <span class="co-dchip ${bCls}">自我界線 ${bSign}</span>
      </div>
      <strong class="co-coach-tag">${escapeHtml(tag)}</strong>
      <p>${escapeHtml(text)}</p>
    `;
  }

  function renderSummaryCard() {
    const sc = CO_SCENARIOS[activePersona];
    const sumEl = $("co-finish-card");
    const descEl = $("co-finish-summary");
    const statsEl = $("co-finish-stats");
    if (!sumEl || !descEl) return;

    sumEl.classList.remove("hidden");
    $("co-choices-area")?.classList.add("hidden");

    if (statsEl) {
      statsEl.innerHTML = `
        <div><span>對方安心度</span><strong>${temp}°C</strong></div>
        <div><span>守住自我界線</span><strong>${boundary}%</strong></div>
      `;
    }

    if (temp >= 70 && boundary >= 70) {
      descEl.textContent = "你同時顧到了對方的情緒與自己的真實，是最穩健的雙贏對話。建議將這份節奏帶入出櫃信，或先找地圖上的友善據點放鬆。";
    } else if (temp >= 70) {
      descEl.textContent = "你成功安撫了對方的擔憂，不過別忘了也可以溫柔地表達自己的需求與底線，不需要一直退讓或道歉。";
    } else if (boundary >= 70) {
      descEl.textContent = "你很勇敢地守住了真實的自己！下次試著在開口前多加一句「我知道你是關心我」，讓對方防衛先降下來。";
    } else {
      descEl.textContent = "剛開始面對親人提問容易緊繃非常正常。多練習幾次「先接住善意、再給留白時間」的句型，慢慢就會找到舒服的節奏。";
    }

    if (!state.completedPersonas.includes(activePersona)) {
      state.completedPersonas.push(activePersona);
      saveCoState(state);
      renderPersonaTabs();
      if (state.completedPersonas.length === 1) onUnlockBadge?.("破冰對話練習生");
      if (state.completedPersonas.length >= 3) onUnlockBadge?.("家庭溝通引路人");
      onReward?.(15, 10, `完成與「${sc.shortName}」的模擬對話`);
      onProgressChange?.();
    }
  }

  function renderTurnChoices() {
    const sc = CO_SCENARIOS[activePersona];
    const list = $("co-choices-list");
    if (!list) return;

    if (turnIndex >= sc.turns.length) {
      finished = true;
      updateMeters();
      renderSummaryCard();
      return;
    }

    const turn = sc.turns[turnIndex];
    list.innerHTML = turn.choices.map((c, idx) => `
      <button type="button" class="co-choice-btn" data-idx="${idx}">
        ${state.blindMode ? "" : `<span class="co-choice-tag">${escapeHtml(c.tag)}</span>`}
        <span>${escapeHtml(c.text)}</span>
      </button>`).join("");

    list.querySelectorAll(".co-choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isBusy || finished) return;
        const choice = turn.choices[Number(btn.dataset.idx)];
        runDialogueStep(choice.text, choice.deltaTemp, choice.deltaBoundary, choice.reply, choice.coach, choice.tag);
      });
    });
  }

  function runDialogueStep(userText, dTemp, dBound, reply, coach, tag) {
    if (isBusy || finished) return;
    isBusy = true;
    const sc = CO_SCENARIOS[activePersona];

    appendBubble("user", "我", userText);
    transcript.push({ role: "我", text: userText });

    const typingNode = showTypingBubble(sc.shortName);
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
      typingNode?.remove();
      temp = Math.max(10, Math.min(100, temp + dTemp));
      boundary = Math.max(10, Math.min(100, boundary + dBound));

      appendBubble("partner", sc.shortName, reply);
      transcript.push({ role: sc.shortName, text: reply });
      renderCoach(tag, dTemp, dBound, coach);

      turnIndex += 1;
      isBusy = false;
      updateMeters();

      if (turnIndex < sc.turns.length) {
        const nextLine = sc.turns[turnIndex].partnerLine;
        setTimeout(() => {
          appendBubble("partner", sc.shortName, nextLine);
          transcript.push({ role: sc.shortName, text: nextLine });
        }, 220);
      }
      renderTurnChoices();
    }, 380);
  }

  function resetSimulator() {
    clearTimeout(typingTimer);
    isBusy = false;
    finished = false;
    const sc = CO_SCENARIOS[activePersona];
    turnIndex = 0;
    temp = sc.startTemp;
    boundary = sc.startBoundary;
    transcript = [];

    renderPersonaTabs();
    const gEl = $("co-header-glyph");
    const nEl = $("co-partner-name");
    const sEl = $("co-partner-scene");
    if (gEl) gEl.textContent = sc.glyph;
    if (nEl) nEl.textContent = sc.name;
    if (sEl) sEl.textContent = `場景：${sc.scene}`;

    const log = $("co-chat-log");
    if (log) log.innerHTML = "";
    $("co-finish-card")?.classList.add("hidden");
    $("co-choices-area")?.classList.remove("hidden");

    const coachBox = $("co-coach-body");
    if (coachBox) {
      coachBox.innerHTML = `<p class="co-coach-placeholder">點選左側回應選項，或直接輸入你想說的話，教練會即時分析這句話對「對方安心度」與「自我界線」的影響。</p>`;
    }

    appendBubble("partner", sc.shortName, sc.turns[0].partnerLine);
    transcript.push({ role: sc.shortName, text: sc.turns[0].partnerLine });
    syncFusionSpotInfo();
    updateMeters();
    renderTurnChoices();
  }

  // 三步行動引導條聯動
  $("co-step-vespa")?.addEventListener("click", () => onSwitchView?.("vespa"));
  $("co-step-talk")?.addEventListener("click", () => switchSubTab("sim"));
  $("co-step-map")?.addEventListener("click", () => onNavigateMap?.({ filter: "talk" }));

  // 三合一融合卡：直接規劃路線／騎愛車出發
  $("co-fusion-route-btn")?.addEventListener("click", () => {
    const sc = CO_SCENARIOS[activePersona];
    onPlanRouteToSpot?.({ spotId: sc.recommendedSpotId, autoRide: false });
  });
  $("co-fusion-ride-btn")?.addEventListener("click", () => {
    const sc = CO_SCENARIOS[activePersona];
    onPlanRouteToSpot?.({ spotId: sc.recommendedSpotId, autoRide: true });
  });

  // 常用同理起手式快捷詞片
  document.querySelectorAll("#co-quick-starters .co-starter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const input = $("co-custom-input");
      if (!input || finished) return;
      const snippet = chip.dataset.snippet || "";
      const cur = input.value.trim();
      input.value = cur ? `${cur}${snippet}` : snippet;
      input.focus();
    });
  });

  // 盲測模式切換
  const blindToggle = $("co-blind-toggle");
  if (blindToggle) {
    blindToggle.checked = state.blindMode;
    blindToggle.addEventListener("change", () => {
      state.blindMode = blindToggle.checked;
      saveCoState(state);
      renderTurnChoices();
      showToast(state.blindMode ? "已開啟盲測模式，隱藏策略標籤" : "已顯示策略提示標籤");
    });
  }

  $("co-restart-btn")?.addEventListener("click", resetSimulator);

  $("co-pause-btn")?.addEventListener("click", () => {
    if (isBusy || finished) return;
    const sc = CO_SCENARIOS[activePersona];
    appendBubble("user", "我（暫停緩衝）", sc.pauseLine);
    transcript.push({ role: "我（暫停緩衝）", text: sc.pauseLine });
    temp = Math.min(100, temp + 8);
    boundary = Math.min(100, boundary + 6);
    updateMeters();
    renderCoach(
      "安全暫停句",
      8,
      6,
      "感覺氣氛快升溫時，先按暫停鍵不是逃避，而是保護彼此不說出傷人的重話。等雙方冷靜下來再續聊更有力。"
    );
    showToast("已示範「安全暫停句」，未消耗回合");
  });

  $("co-custom-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("co-custom-input");
    const text = (input?.value || "").trim();
    if (!text || isBusy || finished) return;
    input.value = "";
    const sc = CO_SCENARIOS[activePersona];
    const res = analyzeCustomReply(text, sc);
    runDialogueStep(text, res.deltaTemp, res.deltaBoundary, res.reply, res.coach, res.tag);
  });

  $("co-copy-summary-btn")?.addEventListener("click", () => {
    const sc = CO_SCENARIOS[activePersona];
    const lines = [
      `【驕傲同行・出櫃模擬對話小抄】對象：${sc.name}`,
      `最終結果：對方安心度 ${temp}°C｜自我界線 ${boundary}%`,
      "---",
      ...transcript.map((m) => `${m.role}：${m.text}`)
    ].join("\n");
    copyText(lines, "已複製本次對話重點小抄", showToast);
  });

  $("co-to-letter-btn")?.addEventListener("click", () => {
    const sc = CO_SCENARIOS[activePersona];
    state.translator.target = sc.translatorTarget;
    state.letterDraft = "";
    saveCoState(state);
    renderTranslator();
    switchSubTab("letter");
    showToast(`已帶入「${sc.shortName}」產生出櫃信`);
  });

  $("co-to-map-btn")?.addEventListener("click", () => {
    onNavigateMap?.({ filter: "talk", flyTo: { lat: 25.0268, lng: 121.5228, zoom: 14 } });
  });

  /* ---------------- 子頁 B：一句話轉譯與出櫃信 ---------------- */
  function renderTranslator(preserveEdited = false) {
    const tr = state.translator;
    const renderChips = (id, obj, activeKey, field) => {
      const el = $(id);
      if (!el) return;
      el.innerHTML = Object.entries(obj).map(([k, v]) => `
        <button type="button" class="co-chip ${k === activeKey ? "active" : ""}" data-val="${k}">
          ${escapeHtml(v.label)}
        </button>`).join("");
      el.querySelectorAll(".co-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.translator[field] = btn.dataset.val;
          state.letterDraft = "";
          saveCoState(state);
          renderTranslator(false);
        });
      });
    };

    renderChips("co-tr-targets", TARGET_OPENINGS, tr.target, "target");
    renderChips("co-tr-fears", FEAR_DATA, tr.fear, "fear");
    renderChips("co-tr-frames", FRAME_DATA, tr.frame, "frame");

    const toneSlider = $("co-tone-slider");
    const toneLabels = { 1: "含蓄試探", 2: "溫柔堅定", 3: "深情書信" };
    if (toneSlider) toneSlider.value = String(tr.tone || 2);
    const tl = $("co-tone-label");
    if (tl) tl.textContent = toneLabels[tr.tone] || "溫柔堅定";

    const fear = FEAR_DATA[tr.fear] || FEAR_DATA.lonely;
    const frame = FRAME_DATA[tr.frame] || FRAME_DATA.love_trust;
    const badge = $("co-active-frame-badge");
    if (badge) badge.textContent = frame.label;
    const rEl = $("co-compare-risk");
    const sEl = $("co-compare-safe");
    const wEl = $("co-compare-why");
    if (rEl) rEl.textContent = fear.risk;
    if (sEl) sEl.textContent = fear.safe;
    if (wEl) wEl.textContent = fear.why;

    const ta = $("co-letter-textarea");
    if (ta && !preserveEdited) {
      ta.value = state.letterDraft || buildLetterText(tr);
    }
  }

  $("co-tone-slider")?.addEventListener("input", (e) => {
    state.translator.tone = Number(e.target.value);
    state.letterDraft = "";
    saveCoState(state);
    renderTranslator(false);
  });

  $("co-regenerate-letter-btn")?.addEventListener("click", () => {
    state.letterDraft = "";
    saveCoState(state);
    renderTranslator(false);
    showToast("已重新產生個人化出櫃信草稿");
  });

  $("co-save-letter-btn")?.addEventListener("click", () => {
    state.letterDraft = $("co-letter-textarea")?.value || "";
    saveCoState(state);
    onUnlockBadge?.("溫柔轉譯達人");
    showToast("已將出櫃信草稿存於本機裝置");
  });

  $("co-copy-letter-btn")?.addEventListener("click", () => {
    const txt = $("co-letter-textarea")?.value || "";
    copyText(txt, "已複製整封出櫃信", showToast);
  });

  $("co-preview-letter-btn")?.addEventListener("click", () => {
    const txt = $("co-letter-textarea")?.value || "";
    openModal?.(
      "出櫃信紙預覽",
      `<div class="co-letter-preview">${escapeHtml(txt).replace(/\n/g, "<br />")}</div>
       <div style="margin-top:12px;">
         <button type="button" class="btn-solid full" id="co-modal-copy-letter">複製這封信</button>
       </div>`
    );
    document.getElementById("co-modal-copy-letter")?.addEventListener("click", () => {
      copyText(txt, "已複製出櫃信", showToast);
    });
  });

  /* ---------------- 子頁 C：長輩轉譯包與試水溫 ---------------- */
  const elderRoot = $("co-elder-pack-root");
  $("co-elder-font-btn")?.addEventListener("click", (e) => {
    const isLarge = elderRoot?.classList.toggle("elder-large-font");
    e.currentTarget.textContent = isLarge ? "恢復標準字體" : "切換長輩大字版";
    showToast(isLarge ? "已切換長輩友善大字模式" : "已恢復標準閱讀字體");
  });

  $("co-copy-elder-btn")?.addEventListener("click", () => {
    const text = `【給親愛的家人：當孩子向您出櫃時】

如果您的孩子鼓起勇氣告訴您這件事，請先知道：他並不是想推開您，恰恰相反，是因為您在他的生命裡非常重要，他不想一輩子對最愛的人戴著面具。

可以先試著這麼做（三要）：
1. 先給一句安穩的話：「謝謝你願意告訴我，我需要一點時間想一想，但我還是很愛你。」
2. 照顧自己的情緒：可以撥打台灣同志諮詢熱線「同志父母諮詢專線 (02) 2392-1970」（週二 18:00–21:00、週四 14:00–17:00），由同樣身為同志父母的志工親自接聽。
3. 看見眼前的孩子：出櫃前後，他依然是那個愛您、努力生活的孩子。

請盡量先避免的反應（三不）：
1. 不要急著自責（這不是誰沒教好）。
2. 不要說「只是還沒遇到對的人」。
3. 不要在情緒上頭時說重話，先給彼此沉澱的時間。`;
    copyText(text, "已複製長輩閱讀版，可直接貼到 LINE", showToast);
  });

  function renderReadiness() {
    const dims = ["support", "independence", "trust", "emotion"];
    dims.forEach((k) => {
      const sl = $(`co-sl-${k}`);
      const vl = $(`co-vl-${k}`);
      if (sl) sl.value = String(state.readiness[k]);
      if (vl) vl.textContent = String(state.readiness[k]);
    });
    const pct = computeReadinessPct(state.readiness);
    const pctEl = $("co-readiness-pct");
    const barEl = $("co-readiness-bar");
    const tipEl = $("co-readiness-tip");
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (tipEl) {
      if (pct >= 75) {
        tipEl.textContent = "你的外在支持與內在安定感已相當穩健；若也感覺時機適合，可以先從一位最信任的對象練習開口。";
      } else if (pct >= 50) {
        tipEl.textContent = "你正在累積安全感！建議多用「試水溫紀錄」觀察家人態度，不急著一次講完，安全永遠優先。";
      } else {
        tipEl.textContent = "還沒準備好完全沒關係！出櫃沒有期限，先鞏固支持網與生活獨立性，把自己照顧好最重要。";
      }
    }
    onProgressChange?.();
  }

  ["support", "independence", "trust", "emotion"].forEach((k) => {
    $(`co-sl-${k}`)?.addEventListener("input", (e) => {
      state.readiness[k] = Number(e.target.value);
      saveCoState(state);
      renderReadiness();
    });
  });

  function renderProbeLogs() {
    const list = $("co-probe-logs-list");
    if (!list) return;
    const filtered = state.probeLogs.filter((l) => logFilter === "全部" || l.target === logFilter);
    if (!filtered.length) {
      list.innerHTML = `<div class="co-empty">此分類尚無試水溫紀錄。</div>`;
      return;
    }
    list.innerHTML = filtered.map((l) => `
      <div class="co-log-item">
        <div class="co-log-top">
          <strong>${escapeHtml(l.target)} · ${escapeHtml(l.topic)}</strong>
          <span class="co-log-meta">溫度 ${Number(l.score)}/5 · ${escapeHtml(l.date)}</span>
        </div>
        <p>${escapeHtml(l.note)}</p>
        <button type="button" class="co-log-del" data-del="${escapeHtml(l.id)}">刪除</button>
      </div>`).join("");

    list.querySelectorAll(".co-log-del").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.probeLogs = state.probeLogs.filter((x) => x.id !== btn.dataset.del);
        saveCoState(state);
        renderProbeLogs();
      });
    });
  }

  document.querySelectorAll("#co-log-filters .co-filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      logFilter = btn.dataset.lf;
      document.querySelectorAll("#co-log-filters .co-filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderProbeLogs();
    });
  });

  $("co-probe-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const target = $("co-log-target")?.value || "媽媽";
    const topic = $("co-log-topic")?.value || "日常聊天";
    const score = Number($("co-log-score")?.value || 3);
    const noteEl = $("co-log-note");
    const note = (noteEl?.value || "").trim();
    if (!note) {
      showToast("請簡短記下家人的反應或關鍵句");
      return;
    }
    state.probeLogs.unshift({
      id: `co-log-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      target,
      topic,
      score,
      note
    });
    if (noteEl) noteEl.value = "";
    saveCoState(state);
    logFilter = "全部";
    document.querySelectorAll("#co-log-filters .co-filter-pill").forEach((b) => b.classList.toggle("active", b.dataset.lf === "全部"));
    renderProbeLogs();
    showToast("已新增試水溫紀錄（僅存本機）");
  });

  function renderSafetyChecklist() {
    const keys = ["checkContact", "checkPause", "checkPlace", "checkSelfcare"];
    let done = 0;
    keys.forEach((k) => {
      const cb = document.querySelector(`#co-safety-list input[data-key="${k}"]`);
      if (cb) {
        cb.checked = Boolean(state.safety[k]);
        if (cb.checked) done += 1;
      }
    });
    const el = $("co-safety-count");
    if (el) el.textContent = `已完成 ${done} / 4`;
  }

  document.querySelectorAll("#co-safety-list input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => {
      state.safety[cb.dataset.key] = cb.checked;
      saveCoState(state);
      renderSafetyChecklist();
    });
  });

  $("co-safety-map-btn")?.addEventListener("click", () => {
    onNavigateMap?.({ filter: "talk" });
  });

  /* ---------------- 初始化 ---------------- */
  resetSimulator();
  renderTranslator(false);
  renderReadiness();
  renderProbeLogs();
  renderSafetyChecklist();

  return {
    switchSubTab,
    syncVespaCard,
    openPersona(key) {
      if (CO_SCENARIOS[key]) activePersona = key;
      switchSubTab("sim");
      resetSimulator();
    },
    getSummary: getComingOutSummary
  };
}
