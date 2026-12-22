(() => {
  const MODULES = [
    '模块一：测试基础认知','模块二：流程、模型与文档','模块三：用例设计方法',
    '模块四：工具与技能（SVN/Git/Linux/ROS2）','模块五：机器人行业专项','模块六：数据库与 MySQL'
  ];
  const MODULE_SHORT = ['测试基础认知','流程、模型与文档','用例设计方法','工具与技能','机器人行业专项','数据库与 MySQL'];
  const MEMOS = [
    {title:'测试基础认知',icon:'01',chips:['黑盒：关注输入输出','白盒：关注内部逻辑','灰盒：内外结合','测试左移：尽早介入','缺陷二八：集中在少数模块','测试标准：用户需求'],bullets:['测试维度：需求、界面、功能、易用、安全、性能、兼容、可靠性。','缺陷报告写清环境、前置条件、步骤、实际结果、预期结果和证据。','测试原则：尽早测试、穷尽不可能、缺陷聚集、测试依赖上下文。'],alert:'测试只能降低风险并提供质量信息，不能证明软件绝对没有缺陷。'},
    {title:'流程、模型与文档',icon:'02',chips:['V模型：阶段对应验证','H模型：测试活动并行','灰度：小流量逐步放量','SIT：集成测试','UAT：用户验收','准入准出：明确门槛'],bullets:['生命周期：需求→可行性→立项→分析→开发测试→验收→上线。','测试流程：需求评审→计划与分析→用例设计评审→环境准备→执行与缺陷跟进→回归→报告。','回归关注复测缺陷、冒烟、新增需求、受影响关联功能及兼容旧功能。'],alert:'计划偏人员、范围、进度、资源和风险；方案偏具体策略、方法与执行方式。'},
    {title:'用例设计方法',icon:'03',chips:['等价类：分类取代表值','边界值：边界及相邻值','判定表：条件组合','因果图：因果关系','场景法：业务流程','状态迁移：状态与事件','错误推测：经验补充','正交法：高效组合'],bullets:['用例要素：编号、标题、前置条件、步骤、测试数据、预期结果、优先级。','一个有效用例要可执行、可判定，覆盖正常、异常、边界和重要业务流程。','AI可辅助扩展场景，但需要人工核对业务规则、重复性和可执行性。'],alert:'等价类减少冗余，边界值抓临界错误；两者常配合使用。'},
    {title:'工具与技能',icon:'04',chips:['SVN：集中式','Git：分布式','pwd/ls/cd：定位与浏览','grep/sed：筛选文本','tail -F：跟踪日志','df/du/free：资源检查','chmod/chown：权限与归属','ROS2/CAN：机器人通信'],bullets:['Git流程：clone→pull/fetch→add→commit→push，提交前查看status和diff。','目录文件：pwd查看位置；ls -la列出含隐藏项；cd切换；mkdir -p建层级目录；cp/mv复制移动；find按条件查找。','日志定位：less分页；head/tail查看首尾；tail -F持续跟踪；grep -n/-i/-C筛选行和上下文；sed -n按行范围打印。','输入输出：|连接命令；>覆盖、>>追加；2>&1合并错误输出；tee可同时显示和保存。','系统资源：ps查看进程；top观察负载；free -h看内存；df -h看文件系统空间；du -sh看目录占用；ss -tulpn查监听端口。','权限传输：chmod调整权限，chown改属主；SSH远程登录；scp上传下载；tar -czvf压缩、tar -tzf先检查压缩包清单。','ROS2常查node/topic/service/action/param/bag/doctor；多机通信排查Domain和QoS。'],alert:'删除、递归改权限、强制终止进程或重启服务前，先确认目标、权限和影响范围。'},
    {title:'数据库与 MySQL',icon:'06',chips:['库→表→字段→记录','INSERT/SELECT/UPDATE/DELETE','WHERE：行过滤','GROUP BY：分组','HAVING：组过滤','JOIN：表连接','NULL：IS NULL','LIMIT：分页'],bullets:['先定位库表：SHOW DATABASES→USE→SHOW TABLES→DESC。','查询重点：WHERE、LIKE、IN、BETWEEN、ORDER BY、LIMIT。','聚合重点：COUNT(*)与COUNT(字段)区别，WHERE在分组前，HAVING在分组后。','写入和删除先核对WHERE与影响行数，页面校验要串联接口、数据库和缓存。','MySQL练习应能写出建表、增删改查、连接、分组、日期函数和备份命令。'],alert:'NULL不能用等号判断。UPDATE、DELETE、DROP执行前先确认环境、条件和备份。'},
    {title:'机器人行业专项',icon:'05',chips:['AGV：预设路线','AMR：自主规划','功能与性能','定位与导航','避障与安全','通信与续航','云端调度','软硬件集成'],bullets:['机器人产业链：上游零部件→中游本体→下游应用。','典型测试：任务主流程、路径规划、避障、回充、弱网断网、多机协同、OTA升级。','整机验证也需关注环境适应、可靠性、负载、精度和安全保护。'],alert:'人形机器人重点关注平衡、步态、跌倒恢复、灵巧操作和人机交互安全。'}
  ];
  const INTERVIEW_SETS = [
    {title:'需求评审与测试设计',level:'初级 / 中级',duration:'约 10 分钟',intro:'你刚接手一个登录改版需求，需求只写了“支持手机号登录，操作简单”。产品希望本周提测。',rounds:[
      {q:'你会怎样准备需求评审？先说你要澄清的内容和理由。',follow:'产品回复“正常登录即可，细节按常见做法”。你会如何把模糊需求变成可验证规则？',points:['确认手机号格式、区号和账号状态规则','确认验证码或密码方式、错误次数、锁定与找回流程','确认异常反馈、频率限制、兼容范围与验收标准'],answer:'先拆出登录方式、输入规则、账号状态、认证失败策略、频控和异常提示，再逐项确认边界和验收标准。把结论补入需求或评审记录，避免用“常见做法”代替业务规则。'},
      {q:'需求确认后，你会怎样设计登录测试点？请按场景组织，而非只罗列按钮。',follow:'时间只剩半天，你如何安排优先级并说明未覆盖风险？',points:['正常、异常、边界和状态场景','账号与验证码/密码组合及账号冻结、锁定','重复提交、频率限制、弱网、兼容和安全','优先保障主流程及高风险认证场景'],answer:'先覆盖成功主流程，再覆盖手机号格式和长度边界、验证码或密码错误/过期/重复使用、账号不存在/冻结/锁定、频率限制、重复点击、网络中断与恢复、会话状态和敏感信息保护。时间不足时依据用户影响和发生风险排序，记录未测范围、影响与建议。'},
      {q:'开发说“验证码错误提示是小问题，不改也能上线”。你如何推动处理？',follow:'如果负责人决定遗留，你会怎样记录并跟踪？',points:['提供需求依据、环境、版本、复现步骤和证据','说明用户影响、出现条件及严重程度','和产品/负责人对齐发布风险与验收口径','记录决策人、临时措施和计划修复版本'],answer:'先确认需求和实际表现，提供稳定复现步骤、测试数据、环境版本及截图/日志，说明影响的用户和流程。与产品确认是否符合规则，再由负责人按风险决定。若遗留，记录影响范围、临时规避、决策和修复计划，并纳入后续回归。'}]},
    {title:'缺陷分析与回归',level:'初级 / 中级',duration:'约 8 分钟',intro:'订单支付后页面显示成功，但订单列表仍为待支付。开发在本机无法复现，项目计划今天发布。',rounds:[
      {q:'你会怎样补充缺陷信息并协助定位？',follow:'同一问题偶发，你如何提高复现率并保留有效证据？',points:['记录账号、订单号、环境、版本与时间点','检查支付回调、接口响应、订单状态和日志关联','提供前置条件、步骤、预期/实际结果及录屏/日志','区分展示延迟、数据状态未更新和重复回调等可能原因'],answer:'保留订单号、支付流水号、账号、时间戳、环境和版本，记录支付前后操作、页面表现、接口请求响应及服务日志。先核对支付状态与订单状态是否一致，再判断是回调、异步更新、缓存或页面刷新问题。偶现问题按时间线重复观察，保存每次成功/失败的条件和证据。'},
      {q:'缺陷修复后，你会验证哪些内容？回归范围如何确定？',follow:'如果修复引入订单重复或金额异常，你如何处置？',points:['复测原始步骤和原失败条件','覆盖相关支付方式、重复回调、取消/超时等分支','检查订单状态、金额、库存及退款等关联链路','发生资金或数据风险立即升级并停止发布评估'],answer:'先在原环境按原步骤复测，再覆盖修复影响的支付回调、重复提交、超时、取消、订单状态和关联数据。根据变更模块、调用链及历史缺陷扩大回归。涉及金额或订单数据异常应保留证据、及时升级并评估暂停发布或回滚。'}]},
    {title:'Linux 日志与服务排查',level:'初级 / 中级',duration:'约 8 分钟',intro:'测试环境接口突然大量超时。你能登录 Linux 服务器，有应用日志和服务管理权限。',rounds:[
      {q:'请口述你会先检查什么，以及使用哪些命令。',follow:'日志文件很大且持续写入，你怎样筛选最近的错误上下文？',points:['确认时间、影响范围、版本和是否可复现','检查服务状态、进程、资源、磁盘和端口','使用 journalctl/tail/grep 查看相关日志','区分网络、资源、依赖服务和应用异常'],answer:'先界定开始时间、受影响接口和范围，确认版本及近期变更。用 systemctl status 或 ps 查看服务，用 top、free -h、df -h 检查资源，用 ss -tulpn 查看监听端口；再用 journalctl 或 tail -F 结合 grep 按时间和请求标识筛日志。'},
      {q:'你发现磁盘空间使用率接近满，但不确定哪些日志可清理。你怎么处理？',follow:'若日志含用户标识或令牌，你如何分享排查材料？',points:['df -h 查看文件系统，du -sh 定位目录占用','确认文件归属、轮转策略及服务仍否持有文件','未经授权不直接删除生产文件','日志脱敏后通过受控渠道分享'],answer:'先用 df -h 确认满的是哪个挂载点，再用 du -sh 分层定位占用目录，检查日志轮转配置和文件占用情况。确认责任服务和保留要求后按运维流程清理或扩容，不盲目 rm。分享日志前脱敏令牌、手机号等信息。'}]},
    {title:'机器人系统场景分析',level:'机器人测试岗',duration:'约 10 分钟',intro:'酒店配送机器人偶尔接到任务后停在走廊，云端显示任务执行中，现场没有明显障碍。',rounds:[
      {q:'你会如何拆分链路定位问题？请说明要收集的证据。',follow:'日志显示 ROS 2 话题仍有消息，但底盘没有移动，你下一步查哪里？',points:['云端任务分配、设备在线和状态同步','机器人应用日志、ROS 2 节点/话题及时间戳','导航定位、规划结果、控制指令和底盘反馈','CAN/串口链路、急停和安全状态'],answer:'沿云端调度、设备通信、任务节点、导航规划、运动控制到底盘反馈逐层确认。对齐同一时间戳，采集任务ID、ROS 2 节点与相关话题、定位和规划状态、速度指令、底盘反馈、CAN/串口报文及急停/安全状态。'},
      {q:'如何设计复现和回归场景，判断是否与网络、定位或安全保护有关？',follow:'如果复现需要在有人通行的现场测试，你怎样控制风险？',points:['固定路线、地图、负载、软件版本和网络条件','比较正常网络/弱网恢复与不同定位场景','验证障碍物、急停、低电量等安全状态及恢复','隔离区域、设置观察员和急停措施'],answer:'固定路线、地图、载荷、版本和任务条件，分组改变网络质量、定位初始条件和走廊环境，重复采集同类日志。验证急停、障碍物、低电量触发及恢复。现场测试需隔离运行区域、告知人员、安排观察员并确保急停可用。'}]},
    {title:'行为面试与沟通协作',level:'通用',duration:'约 6 分钟',intro:'面试官希望了解你如何在需求变化、工期紧张或跨团队意见不一致时保证测试质量。',rounds:[
      {q:'讲一次你发现重要风险并推动团队处理的经历。请按背景、行动、结果组织回答。',follow:'如果没有真实项目经验，请用一个练习项目说明你会怎样做。',points:['背景和风险描述具体','说明个人采取的分析与沟通行动','体现证据、优先级和协作','结果可验证并总结改进'],answer:'可按 STAR 结构表达：背景说明项目和风险，任务说明你负责的目标，行动讲清分析依据、沟通对象和验证步骤，结果给出可核对的影响或结论，最后补充复盘。不要虚构指标或把团队结果都说成个人成果。'},
      {q:'开发和产品对缺陷结论意见不一致，你会怎样推动达成决策？',follow:'如果讨论后仍无法一致且发布窗口临近，你怎么做？',points:['回到已确认需求和验收标准','提供可复现步骤、数据和影响证据','明确分歧点并请对应负责人判断','记录结论、风险和后续动作'],answer:'先确认需求版本和验收口径，提供环境、步骤、预期/实际结果及证据，聚焦具体分歧，不用主观判断争论。必要时请产品确认业务规则、负责人评估风险。临近发布仍未解决时，清晰记录未决风险和决策人，供发布决策使用。'}]}
  ];
  const STORE='cexue.study.v1';
  const DEFAULTS={wrong:[],stats:{answered:0,correct:0,objective:0,sessions:0},history:[],knowledge:null,knowledgeName:null};
  let data=loadStore();
  let scope='mixed',quantity=30,activeView='home',currentQuiz=null,toastTimer=null,quizTimer=null;
  const savedReadingScale=Number(localStorage.getItem('cexue.fontScale'));
  let readingScale=savedReadingScale?Math.max(1.2,Math.min(1.8,savedReadingScale<1.4?1.5:savedReadingScale)):1.5;
  let darkTheme=localStorage.getItem('cexue.theme')!=='light';
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const safe=(v='')=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function loadStore(){try{return {...structuredClone(DEFAULTS),...JSON.parse(localStorage.getItem(STORE)||'{}')}}catch{return structuredClone(DEFAULTS)}}
  function openLocalDatabase(){if(!('indexedDB'in window))return Promise.resolve(null);return new Promise(resolve=>{try{const request=indexedDB.open('cexue-local',1);request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('state'))request.result.createObjectStore('state',{keyPath:'id'})};request.onsuccess=()=>resolve(request.result);request.onerror=()=>resolve(null);request.onblocked=()=>resolve(null)}catch{resolve(null)}})}
  const dbReady=openLocalDatabase();
  function writeLocalDatabase(){dbReady.then(db=>{if(!db)return;const tx=db.transaction('state','readwrite');tx.objectStore('state').put({id:'main',value:data})}).catch(()=>{})}
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(data))}catch{}writeLocalDatabase();renderStats();renderWrongBadge()}
  function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2500)}
  function moduleIndex(name){const idx=MODULES.indexOf(name);return idx<0?0:idx}
  function shortModule(name){const idx=moduleIndex(name);return MODULE_SHORT[idx]||name.replace(/^模块\d+[：:]\s*/, '')}
  function typeLabel(type){return ({choice:'单选题',judge:'判断题',multi:'多选题',fill:'填空题',short:'简答题'})[type]||'练习题'}
  function normalizeLegacyQuestion(q){
    if(q.type!=='judge')return q;
    const accurate=q.explanation||'\u8bf7\u7ed3\u5408\u9700\u6c42\u3001\u73af\u5883\u3001\u6570\u636e\u548c\u5b9e\u9645\u7ed3\u679c\u8fdb\u884c\u5224\u65ad\u3002';
    const options=q.answer
      ? [q.question,'\u8be5\u5224\u65ad\u9700\u8981\u66f4\u591a\u8bc1\u636e\u624d\u80fd\u6210\u7acb\uff0c\u5f53\u524d\u73b0\u8c61\u672c\u8eab\u4e0d\u8db3\u4ee5\u652f\u6301\u7ed3\u8bba\u3002','\u8be5\u573a\u666f\u4e3b\u8981\u4f9d\u8d56\u9875\u9762\u6837\u5f0f\u4e0e\u64cd\u4f5c\u987a\u5e8f\u6765\u5224\u65ad\uff0c\u4e1a\u52a1\u7ed3\u679c\u53ef\u6682\u4e0d\u7eb3\u5165\u3002','\u8be5\u7ed3\u8bba\u6765\u81ea\u5355\u6b21\u6267\u884c\u73b0\u8c61\uff0c\u63a5\u53e3\u3001\u65e5\u5fd7\u548c\u6570\u636e\u72b6\u6001\u4e0d\u5728\u5224\u65ad\u8303\u56f4\u5185\u3002']
      : [accurate,q.question,'\u8be5\u573a\u666f\u5e94\u5148\u786e\u8ba4\u9875\u9762\u63d0\u793a\uff0c\u518d\u6839\u636e\u7ed3\u679c\u51b3\u5b9a\u662f\u5426\u68c0\u67e5\u5176\u4ed6\u94fe\u8def\u3002','\u8be5\u8bf4\u6cd5\u7684\u9002\u7528\u8303\u56f4\u53d6\u51b3\u4e8e\u5b9e\u73b0\u65b9\u5f0f\uff0c\u9700\u6c42\u8981\u6c42\u53ef\u4f5c\u4e3a\u6b21\u8981\u53c2\u8003\u3002'];
    return {...q,type:'choice',question:'\u4ee5\u4e0b\u5173\u4e8e\u201c'+q.question+'\u201d\u7684\u5206\u6790\uff0c\u54ea\u9879\u66f4\u7b26\u5408\u6d4b\u8bd5\u4f9d\u636e\uff1f',options,answer:0,explanation:accurate+' \u8bf7\u7ed3\u5408\u9700\u6c42\u3001\u73af\u5883\u548c\u8bc1\u636e\u94fe\u8fdb\u884c\u9a8c\u8bc1\u3002'};
  }
  function questionSet(){return [...(window.QUESTION_BANK||[]),...(window.EXTRA_QUESTION_BANK||[]),...(window.NEW_QUESTION_BANK||[]),...(window.COVERAGE_QUESTION_BANK||[]),...(window.MYSQL_QUESTION_BANK||[])].filter(q=>MODULES.includes(q.module)).map(normalizeLegacyQuestion)}
  function pruneRemovedModuleWrong(){const allowed=new Set(questionSet().map(q=>q.id)),old=data.wrong.length;data.wrong=data.wrong.filter(id=>allowed.has(id));return old!==data.wrong.length}
  function applyReadingScale(){
    // 手机使用独立的紧凑排版，桌面端继续遵循用户选择的字号。
    const compact=window.matchMedia&&window.matchMedia('(max-width:760px)').matches;
    const effectiveScale=compact?Math.min(readingScale,1.3):readingScale;
    document.documentElement.style.setProperty('--reading-scale',effectiveScale);
    $('#font-scale-label').textContent=`${Math.round(effectiveScale*100)}%`;
  }
  function applyTheme(){
    document.body.classList.toggle('dark-mode',darkTheme);
    const toggle=$('#theme-toggle');
    if(toggle){
      toggle.textContent=darkTheme?'☼':'☾';
      toggle.setAttribute('aria-label',darkTheme?'切换浅色模式':'切换深色模式');
      toggle.title=darkTheme?'切换浅色模式':'切换深色模式';
    }
  }
  function toggleTheme(){darkTheme=!darkTheme;try{localStorage.setItem('cexue.theme',darkTheme?'dark':'light')}catch{}applyTheme()}
  function changeReadingScale(delta){readingScale=Math.max(1.2,Math.min(1.8,Math.round((readingScale+delta)*100)/100));try{localStorage.setItem('cexue.fontScale',String(readingScale))}catch{}applyReadingScale()}
  function shuffle(array){const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function timeEstimate(items){const mins=items.reduce((sum,q)=>sum+({choice:.8,judge:.4,multi:1.2,fill:1.2,short:3.5}[q.type]||1),0);if(mins<1)return '约 1 分钟';return `约 ${Math.round(mins)} 分钟`}
  function parseCount(){const custom=Number($('#custom-count').value);return custom>0?Math.min(800,Math.floor(custom)):quantity}
  function questionMix(n){const pool=poolForScope(),selected=balancedPick(pool,Math.min(n,pool.length));const counts={choice:0,judge:0,multi:0,fill:0,short:0};selected.forEach(q=>counts[q.type]++);for(const type of Object.keys(counts)){const el=$(`#mix-${type}`);if(el)el.textContent=counts[type]}$('#estimated-time').textContent=selected.length?timeEstimate(selected):scope==='wrong'?'暂无错题':timeEstimate(questionSet().slice(0,Math.min(n,questionSet().length)))}
  function poolForScope(){let all=questionSet();if(scope==='module')all=all.filter(q=>q.module===$('#module-select').value);if(scope==='wrong')all=all.filter(q=>data.wrong.includes(q.id));return all}
  function balancedPick(pool,n){if(n<=0)return[];const typeTarget={choice:Math.round(n*.4),judge:Math.round(n*.2),multi:Math.round(n*.14),fill:Math.round(n*.16),short:0};typeTarget.short=n-typeTarget.choice-typeTarget.judge-typeTarget.multi-typeTarget.fill;const selected=[];for(const type of ['choice','judge','multi','fill','short']){const candidates=shuffle(pool.filter(q=>q.type===type));const take=Math.min(typeTarget[type],candidates.length);selected.push(...pickByModule(candidates,take))}if(selected.length<n){const remaining=shuffle(pool.filter(q=>!selected.some(s=>s.id===q.id)));selected.push(...pickByModule(remaining,n-selected.length))}return shuffle(selected)}
  function pickByModule(candidates,n){const groups=new Map();shuffle(candidates).forEach(q=>{if(!groups.has(q.module))groups.set(q.module,[]);groups.get(q.module).push(q)});const keys=shuffle([...groups.keys()]),out=[];while(out.length<n){let moved=false;for(const key of keys){const q=groups.get(key).shift();if(q){out.push(q);moved=true;if(out.length>=n)break}}if(!moved)break}return out}

  function showView(name,label){activeView=name;$$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('#page-label').textContent=label||({home:'学习概览',practice:'开始练习',wrong:'错题复习',knowledge:'知识点',memo:'速记手册',quiz:'正在练习',result:'练习结果',interview:'情景模拟面试'})[name]||'学习空间';window.scrollTo({top:0,behavior:'smooth'});if(name==='wrong')renderWrong();if(name==='knowledge')renderKnowledge();if(name==='memo')renderMemo();if(name==='interview')renderInterview()}
  function moduleOptions(){const s=$('#module-select');s.innerHTML=MODULES.map((m,i)=>`<option value="${safe(m)}">${String(i+1).padStart(2,'0')} · ${safe(MODULE_SHORT[i])}</option>`).join('')}
  function renderHomeModules(){const host=$('#home-modules');host.innerHTML=MODULES.map((m,i)=>{const count=questionSet().filter(q=>q.module===m).length;return `<button class="module-card" data-module="${safe(m)}"><span class="module-number">${String(i+1).padStart(2,'0')}</span><span class="module-info"><b>${safe(MODULE_SHORT[i])}</b><small>${count} 道练习题 · ${topicCountForModule(m)} 个知识章节</small></span><span class="module-arrow">→</span></button>`}).join('');host.querySelectorAll('[data-module]').forEach(b=>b.addEventListener('click',()=>{scope='module';$('#module-select').value=b.dataset.module;selectScope('module');showView('practice')}))}
  function renderStats(){const st=data.stats||DEFAULTS.stats;$('#stat-answered').textContent=st.answered||0;$('#stat-accuracy').textContent=st.objective?Math.round((st.correct||0)/st.objective*100):'—';$('#stat-accuracy-unit').textContent=st.objective?'%':'';$('#stat-wrong').textContent=data.wrong.length;$('#stat-modules').textContent=MODULES.length;$('#question-bank-total').textContent=questionSet().length}
  function renderWrongBadge(){$('#wrong-badge').textContent=data.wrong.length}

  function selectScope(next){scope=next;$$('.scope-option').forEach(b=>b.classList.toggle('selected',b.dataset.scope===scope));$('#module-select-wrap').classList.toggle('hidden',scope!=='module');const max=poolForScope().length;if(scope==='wrong'&&max===0)$('#estimated-time').textContent='暂无错题';else questionMix(parseCount())}
  function setQuantity(n){quantity=n;$$('.quantity-choice').forEach(b=>b.classList.toggle('selected',Number(b.dataset.count)===n));$('#custom-count').value='';questionMix(n)}
  function startQuiz(forceWrong=false){if(forceWrong){scope='wrong';selectScope('wrong')}const pool=poolForScope().filter(q=>['choice','judge','multi','fill','short'].includes(q.type));if(!pool.length){toast(scope==='wrong'?'错题库暂时是空的':'这个范围还没有可用题目');return}const n=Math.min(parseCount(),pool.length);currentQuiz={questions:balancedPick(pool,n),index:0,answers:{},drafts:{},selections:{},finished:false,started:Date.now(),fromWrong:scope==='wrong',sessionId:`s${Date.now()}`};renderQuestion();showView('quiz')}
  function renderQuestion(){
    if(!currentQuiz)return;
    const q=currentQuiz.questions[currentQuiz.index],i=currentQuiz.index+1,total=currentQuiz.questions.length,answer=currentQuiz.answers[q.id],draft=currentQuiz.drafts?.[q.id]||'',isLast=i===total,pct=Math.round((i-1)/total*100);
    const selectable=['choice','judge','multi'].includes(q.type),selected=q.type==='multi'?(answer?.selected||currentQuiz.selections?.[q.id]||[]):answer?[q.type==='judge'?(answer.selected?0:1):answer.selected]:[];
    const expected=q.type==='choice'?[q.answer]:q.type==='judge'?[q.answer?0:1]:q.type==='multi'?q.answers:[],optionItems=q.type==='judge'?['\u6b63\u786e','\u9519\u8bef']:(q.options||[]);
    const options=selectable?`<div class="option-list ${q.type==='multi'?'multi-options':''}">${optionItems.map((o,k)=>{let c='option-item';if(answer&&expected.includes(k))c+=' correct';if(answer&&selected.includes(k)&&!expected.includes(k))c+=' incorrect';if(!answer&&selected.includes(k))c+=' selected';return `<button type="button" class="${c}" data-option="${k}" ${answer?'disabled':''}><span class="option-key">${q.type==='multi'&&selected.includes(k)?'✓':String.fromCharCode(65+k)}</span><span>${safe(o)}</span></button>`}).join('')}</div>${q.type==='multi'&&!answer?'<div class="answer-hint">请选择所有符合条件的选项，再提交答案。</div>':''}`:q.type==='fill'?`<input class="answer-input" id="answer-field" placeholder="输入你的答案" value="${safe(answer?.value??draft)}" ${answer?'disabled':''}><div class="answer-hint">输入答案后点击“提交答案”即可查看判定与解析。</div>`:`<textarea class="answer-textarea" id="answer-field" placeholder="写下你的思路，提交后查看参考答案…" ${answer?'disabled':''}>${safe(answer?.value??draft)}</textarea><div class="answer-hint">简答题由你自行对照参考答案。</div>`;
    clearInterval(quizTimer);
    $('#quiz-container').innerHTML=`<div class="quiz-top"><button class="quiz-back" id="quit-quiz">← 退出本组</button><div class="quiz-progress-label">第 <b>${i}</b> 题 <span style="color:#b9bbc7">/ ${total}</span></div><span class="quiz-progress-label">⏱ <b id="quiz-elapsed">${formatElapsed(Date.now()-currentQuiz.started)}</b></span></div><div class="progress-bar"><div class="progress-fill" style="width:${Math.max(5,pct)}%"></div></div><div class="quiz-workspace"><article class="question-card"><div class="question-meta"><span class="type-chip">${typeLabel(q.type)}</span><span class="module-chip">${safe(shortModule(q.module))}</span></div><h1 class="question-title">${safe(q.question)}</h1>${options}<div id="answer-feedback">${answer?feedbackHtml(q,answer):''}</div><div class="question-actions"><button class="button button-outline" id="previous-question" ${i===1?'disabled':''}>上一题</button>${selectable&&!answer?`<span class="answer-hint">${q.type==='multi'?'可多选':q.type==='judge'?'选择后立即判断':'选择后立即判断'}</span>`:''}<button class="button button-primary" id="next-question">${q.type==='short'&&!answer?'查看参考答案':q.type==='multi'&&!answer&&!isLast?'提交答案':isLast?'完成本组':'下一题'} <span>→</span></button></div></article><aside class="quiz-aside"><h3>本组题目</h3><div class="question-map">${currentQuiz.questions.map((x,j)=>{const a=currentQuiz.answers[x.id],c=j===currentQuiz.index?'current':!a?'':x.type==='short'?(a.selfCorrect===false?'wrong':'answered'):(a.correct?'answered':'wrong');return `<button class="map-dot ${c}" data-jump="${j}">${j+1}</button>`}).join('')}</div><div class="aside-legend"><i></i>当前 <i style="background:#b4e4d0"></i>已完成 <i style="background:#f4c4b7"></i>需复习</div></aside></div>`;
    quizTimer=setInterval(()=>{const clock=$('#quiz-elapsed');if(clock&&currentQuiz)clock.textContent=formatElapsed(Date.now()-currentQuiz.started)},1000);
    $('#quit-quiz').onclick=()=>{if(confirm('退出本组练习？本组尚未完成的进度不会计入成绩。'))showView('practice')};$('#previous-question').onclick=()=>jumpQuestion(currentQuiz.index-1);
    $('#next-question').onclick=()=>{if(isLast){if(q.type==='short'&&!answer){revealShort(q);return}if(q.type==='multi'&&!answer&&currentQuiz.selections[q.id]?.length){gradeMulti(q);return}if(q.type==='fill'&&!answer&&currentQuiz.drafts[q.id]?.trim()){gradeFill(q);return}finishQuiz();return}if(q.type==='choice'||q.type==='judge'){if(!answer){toast('请先选择一个答案');return}}if(q.type==='multi'&&!answer){gradeMulti(q);return}if(q.type==='fill'&&!answer){gradeFill(q);return}if(q.type==='short'&&!answer){revealShort(q);return}jumpQuestion(currentQuiz.index+1)};
    $('#quiz-container').querySelectorAll('[data-option]').forEach(el=>el.addEventListener('click',()=>{if(currentQuiz.answers[q.id])return;const k=Number(el.dataset.option);if(q.type==='multi'){currentQuiz.selections=currentQuiz.selections||{};const chosen=currentQuiz.selections[q.id]||[];currentQuiz.selections[q.id]=chosen.includes(k)?chosen.filter(x=>x!==k):[...chosen,k];renderQuestion()}else gradeChoice(q,q.type==='judge'?k===0:k)}));
    $('#quiz-container').querySelectorAll('[data-jump]').forEach(el=>el.onclick=()=>jumpQuestion(Number(el.dataset.jump)));
    if((q.type==='fill'||q.type==='short')&&!answer){$('#answer-field').addEventListener('input',()=>{currentQuiz.drafts[q.id]=$('#answer-field').value});if(q.type==='fill')$('#answer-field').addEventListener('keydown',e=>{if(e.key==='Enter')gradeFill(q)})}
    if(q.type==='short'&&answer&&answer.selfCorrect===undefined){$('#short-no').onclick=()=>markShort(false);$('#short-yes').onclick=()=>markShort(true)}
  }
  function jumpQuestion(i){currentQuiz.index=Math.max(0,Math.min(i,currentQuiz.questions.length-1));renderQuestion()}
  function normalize(s){return String(s||'').toLowerCase().trim().replace(/[\s\u3000,，。；;：:、!！?？\-_/（）()]/g,'')}
  function gradeChoice(q,selected){const correct=q.type==='judge'?selected===q.answer:selected===q.answer;currentQuiz.answers[q.id]={selected,correct};recordAttempt(q,correct);renderQuestion()}
  function gradeMulti(q){const selected=currentQuiz.selections?.[q.id]||[];if(!selected.length){toast('先选择至少一个答案');return}const correct=selected.length===q.answers.length&&selected.every(v=>q.answers.includes(v));currentQuiz.answers[q.id]={selected,correct};recordAttempt(q,correct);renderQuestion()}
  function gradeFill(q){const value=$('#answer-field')?.value??currentQuiz.drafts[q.id]??'';if(!value.trim()){toast('先填写你的答案，或直接完成本组');return}const answers=q.answers||[];const correct=answers.some(a=>normalize(a)===normalize(value));currentQuiz.answers[q.id]={value,correct};delete currentQuiz.drafts[q.id];recordAttempt(q,correct);renderQuestion()}
  function revealShort(q){const value=$('#answer-field')?.value??currentQuiz.drafts[q.id]??'';currentQuiz.answers[q.id]={value,revealed:true};delete currentQuiz.drafts[q.id];renderQuestion()}
  function markShort(correct){const q=currentQuiz.questions[currentQuiz.index],a=currentQuiz.answers[q.id];if(!a)return;a.selfCorrect=correct;if(!correct){if(!data.wrong.includes(q.id))data.wrong.push(q.id)}else data.wrong=data.wrong.filter(id=>id!==q.id);data.stats.answered++;data.stats.sessions=data.stats.sessions||0;persist();renderQuestion()}
  function recordAttempt(q,correct){data.stats.answered++;if(q.type!=='short'){data.stats.objective++;if(correct)data.stats.correct++}if(!correct){if(!data.wrong.includes(q.id))data.wrong.push(q.id)}else data.wrong=data.wrong.filter(id=>id!==q.id);persist()}
  function correctAnswerText(q){if(q.type==='choice')return q.options[q.answer];if(q.type==='judge')return q.answer?'正确':'错误';if(q.type==='multi')return q.answers.map(i=>q.options[i]).join('、');if(q.type==='fill')return(q.answers||[]).join(' / ');return q.reference||''}
  function feedbackHtml(q,a){if(q.type==='short'){return `<div class="feedback ${a.selfCorrect===undefined?'good':a.selfCorrect?'good':'bad'}"><b>参考答案</b>${safe(q.reference)}${a.selfCorrect===undefined?`<div class="question-actions" style="margin:12px 0 0"><span>对照后自我评估</span><span><button class="button button-outline" id="short-no">需要再复习</button> <button class="button button-primary" id="short-yes">我掌握了</button></span></div>`:`<div style="margin-top:8px">${a.selfCorrect?'已标记为掌握':'已加入错题复习'}</div>`}</div>`}const good=a.correct;return `<div class="feedback ${good?'good':'bad'}"><b>${good?'回答正确':'再记一下这个知识点'}</b>${good?'答对了。':`正确答案：${safe(correctAnswerText(q))}`} ${safe(q.explanation||'')}</div>`}
  function formatElapsed(ms){const s=Math.floor(ms/1000),m=Math.floor(s/60);return `${String(m).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`}
  function finishQuiz(){if(!currentQuiz||currentQuiz.finished)return;currentQuiz.finished=true;clearInterval(quizTimer);const qs=currentQuiz.questions,answers=currentQuiz.answers;for(const q of qs){if(q.type==='short'&&!answers[q.id])answers[q.id]={value:currentQuiz.drafts[q.id]||'',revealed:true}}data.stats.sessions=(data.stats.sessions||0)+1;const elapsed=Date.now()-currentQuiz.started;const right=qs.filter(q=>q.type!=='short'&&answers[q.id]?.correct).length,objective=qs.filter(q=>q.type!=='short').length;const shortCount=qs.filter(q=>q.type==='short').length,skipped=qs.filter(q=>q.type!=='short'&&!answers[q.id]).length;data.history.unshift({date:new Date().toISOString(),right,objective,short:shortCount,total:qs.length,skipped,elapsed,fromWrong:currentQuiz.fromWrong});data.history=data.history.slice(0,100);persist();renderResult(right,objective,shortCount,elapsed,skipped);showView('result')}
  function renderResult(right,objective,shortCount,elapsed,skipped=0){const percent=objective?Math.round(right/objective*100):'—';const detail=currentQuiz.questions.map((q,i)=>{const a=currentQuiz.answers[q.id],state=!a?'未作答':q.type==='short'?(a.selfCorrect===undefined?'已查看参考答案':a.selfCorrect?'自评掌握':'加入错题复习'):a.correct?'答对':'答错',correct=correctAnswerText(q);return `<div class="result-row"><b>${i+1}. ${safe(q.question)}</b><small>${state}${q.type==='short'?` · 参考答案：${safe(correct)}`:a&&!a.correct?` · 正确答案：${safe(correct)}`:''}</small></div>`}).join('');$('#result-container').innerHTML=`<div class="result-card"><div class="result-icon">${percent==='—'?'✧':Number(percent)>=80?'✓':'✦'}</div><h1>这组练习完成了</h1><p>${new Date().toLocaleString('zh-CN',{month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'})} · 用时 ${formatElapsed(elapsed)}</p><div class="result-score">${percent}${percent==='—'?'':'%'}</div><div class="result-stats"><div><b>${right} / ${objective}</b><small>客观题答对</small></div><div><b>${shortCount}</b><small>简答题参考答案</small></div><div><b>${skipped}</b><small>未作答</small></div><div><b>${data.wrong.length}</b><small>待复习错题</small></div></div><div class="result-actions"><button class="button button-outline" id="result-home">回到概览</button><button class="button button-primary" id="result-again">再来一组 →</button></div><div class="result-review"><h2>本组题目回顾</h2>${detail}</div></div>`;$('#result-home').onclick=()=>showView('home');$('#result-again').onclick=()=>{showView('practice');startQuiz()}}

  function renderWrong(){const all=questionSet(),wrong=all.filter(q=>data.wrong.includes(q.id));$('#wrong-count-label').textContent=wrong.length?`目前有 ${wrong.length} 道题等待复习`:'错题会在这里等待你再次挑战';$('#wrong-summary').innerHTML=`<div class="wrong-summary-card"><small>待复习</small><b>${wrong.length}</b></div><div class="wrong-summary-card"><small>错题练习次数</small><b>${data.history.filter(h=>h.fromWrong).length||0}</b></div><div class="wrong-summary-card"><small>总练习组数</small><b>${data.stats.sessions||0}</b></div>`;$('#practice-wrong').disabled=!wrong.length;$('#practice-wrong').style.opacity=wrong.length?1:.5;const host=$('#wrong-list');if(!wrong.length){host.innerHTML=`<div class="empty-state"><div class="empty-icon">✧</div><b>这里还没有错题</b><p>完成一组练习后，答错的客观题会自动收录于此。</p><button class="button button-primary" data-empty-start>去做一组练习</button></div>`;host.querySelector('[data-empty-start]').onclick=()=>showView('practice');return}host.innerHTML=wrong.map((q,i)=>`<article class="wrong-item"><span class="wrong-item-index">${String(i+1).padStart(2,'0')}</span><div><h3>${safe(q.question)}</h3><p>${safe(shortModule(q.module))} · ${typeLabel(q.type)} · 答案：${safe(correctAnswerText(q))}</p></div><div class="wrong-item-actions"><button class="small-action" data-single="${q.id}">单独重练</button><button class="small-action" data-remove="${q.id}">移出</button></div></article>`).join('');host.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{data.wrong=data.wrong.filter(x=>x!==b.dataset.remove);persist();renderWrong()});host.querySelectorAll('[data-single]').forEach(b=>b.onclick=()=>{const q=questionSet().find(x=>x.id===b.dataset.single);currentQuiz={questions:[q],index:0,answers:{},drafts:{},selections:{},started:Date.now(),fromWrong:true};renderQuestion();showView('quiz')})}

  function parseMarkdown(md){const lines=String(md||'').replace(/\r/g,'').split('\n'),topics=[];let current={title:'知识点总览',level:1,lines:[]};for(const line of lines){const match=line.match(/^(#{1,6})\s+(.+)$/);if(match){if(current.lines.length||current.title!=='知识点总览')topics.push(current);const title=match[2].trim(),numbered=title.match(/^(\d+(?:\.\d+)+)\b/),level=numbered?numbered[1].split('.').length+1:match[1].length;current={title,level,lines:[line]}}else current.lines.push(line)}topics.push(current);return topics.filter(t=>t.lines.join('').trim()||t.title)}
  function topics(){return parseMarkdown(data.knowledge||window.DEFAULT_KNOWLEDGE||'')}
  function topicModuleIndex(title){const m=title.match(/^模块([一二三四五六七八九十\d]+)/);if(!m)return -1;const map={'一':0,'二':1,'三':2,'四':3,'五':4,'六':5,'七':6,'1':0,'2':1,'3':2,'4':3,'5':4,'6':5,'7':6};return map[m[1]]??-1}
  function topicCountForModule(m){const idx=MODULES.indexOf(m);return topics().filter(t=>topicModuleIndex(t.title)===idx&&t.level>=3).length}
  function currentModuleTopics(){const ts=topics();let current=-1;return ts.filter(t=>{if(t.level===2){current=topicModuleIndex(t.title);return current>=0}return t.level>=3&&current>=0})}
  function markdownInline(s){return safe(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((https?:[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1</a>')}
  function renderMarkdown(md){
  const lines=String(md||'').replace(/\r/g,'').split('\n');
  let html='',ul=false,ol=false,table=false,quote=false,code=false,codeLines=[];
  const closeLists=()=>{if(ul){html+='</ul>';ul=false}if(ol){html+='</ol>';ol=false}};
  const closeTable=()=>{if(table){html+='</tbody></table>';table=false}};
  const closeQuote=()=>{if(quote){html+='</blockquote>';quote=false}};
  const closeCode=()=>{if(code){html+='<pre><code>'+safe(codeLines.join('\n'))+'</code></pre>';code=false;codeLines=[]}};
  for(const raw of lines){
    const line=raw.trimEnd(),trimmed=line.trim();
    if(/^```/.test(trimmed)){
      if(code)closeCode();
      else{closeLists();closeTable();closeQuote();code=true;codeLines=[]}
      continue;
    }
    if(code){codeLines.push(raw);continue}
    if(!trimmed){closeLists();closeTable();closeQuote();continue}
    const hm=line.match(/^(#{1,6})\s+(.+)$/);
    if(hm){closeLists();closeTable();closeQuote();const n=Math.min(6,Number(hm[1].length));html+='<h'+n+'>'+markdownInline(hm[2])+'</h'+n+'>';continue}
    if(/^\s*\|/.test(line)){
      closeLists();closeQuote();
      if(/\|?\s*:?-{3,}/.test(line))continue;
      const cells=line.replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
      if(!table){html+='<table><thead><tr>'+cells.map(c=>'<th>'+markdownInline(c)+'</th>').join('')+'</tr></thead><tbody>';table=true}
      else html+='<tr>'+cells.map(c=>'<td>'+markdownInline(c)+'</td>').join('')+'</tr>';
      continue;
    }
    closeTable();
    const bm=line.match(/^\s*[-*+]\s+(.+)/),om=line.match(/^\s*\d+[.)、]\s+(.+)/);
    if(bm){if(ol){html+='</ol>';ol=false}if(!ul){html+='<ul>';ul=true}html+='<li>'+markdownInline(bm[1])+'</li>';continue}
    if(om){if(ul){html+='</ul>';ul=false}if(!ol){html+='<ol>';ol=true}html+='<li>'+markdownInline(om[1])+'</li>';continue}
    closeLists();
    if(/^\s*>/.test(line)){if(!quote){html+='<blockquote>';quote=true}html+=markdownInline(line.replace(/^\s*>\s?/,''))+'<br>';continue}
    closeQuote();
    if(/^---+$/.test(trimmed)){html+='<hr>';continue}
    html+='<p>'+markdownInline(line)+'</p>';
  }
  closeCode();closeLists();closeTable();closeQuote();return html;
}
  function renderKnowledge(){const ts=topics(),nav=$('#topic-nav'),content=$('#topic-content');$('#library-name').textContent=data.knowledgeName||'软件测试知识体系总结';$('#library-meta').textContent=`${ts.filter(t=>t.level>=2).length} 个标题章节 · 本地知识库`;$('#topic-count').textContent=ts.filter(t=>t.level>=2).length;const viewTopics=ts.filter(t=>t.level>=2);nav.innerHTML=viewTopics.map((t,i)=>`<button class="${t.level>2?'subtopic':''} ${i===0?'active':''}" data-topic="${i}">${safe(t.title)}</button>`).join('');const display=(idx)=>{const t=viewTopics[idx]||viewTopics[0];if(!t)return;const start=ts.indexOf(t),next=ts.slice(start+1).find(x=>x.level<=t.level),end=next?ts.indexOf(next):ts.length;const merged=ts.slice(start,end).map(x=>x.lines.join('\n')).join('\n');content.innerHTML=renderMarkdown(merged);nav.querySelectorAll('[data-topic]').forEach(b=>b.classList.toggle('active',Number(b.dataset.topic)===idx))};nav.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>display(Number(b.dataset.topic)));if(viewTopics.length)display(0);else content.innerHTML='<div class="empty-state">文档中没有可显示的 Markdown 标题。</div>'}
  function renderMemo(){const nav=$('#memo-nav'),host=$('#memo-content');nav.innerHTML=MEMOS.map((m,i)=>`<button class="${i===0?'active':''}" data-memo="${i}">${String(i+1).padStart(2,'0')}　${m.title}</button>`).join('');host.innerHTML=MEMOS.map((m,i)=>`<article class="memo-card" id="memo-${i}"><h2><span>${m.icon}</span>${m.title}</h2><div class="memo-chips">${m.chips.map(c=>`<span class="memo-chip">${safe(c)}</span>`).join('')}</div><ul>${m.bullets.map(x=>`<li>${safe(x)}</li>`).join('')}</ul><div class="memo-alert">${safe(m.alert)}</div></article>`).join('');nav.querySelectorAll('[data-memo]').forEach(b=>b.onclick=()=>{nav.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));$(`#memo-${b.dataset.memo}`).scrollIntoView({behavior:'smooth',block:'start'})})}

  let interviewSession=null;
  function renderInterview(){
    const host=$('#interview-container');
    if(!interviewSession){
      host.innerHTML='<div class="interview-grid">'+INTERVIEW_SETS.map((x,i)=>'<article class="interview-card"><div class="interview-card-top"><span>'+String(i+1).padStart(2,'0')+'</span><small>'+safe(x.level)+' · '+safe(x.duration)+'</small></div><h2>'+safe(x.title)+'</h2><p>'+safe(x.intro)+'</p><button class="button button-primary" data-interview="'+i+'">开始模拟 <span>→</span></button></article>').join('')+'</div><p class="source-note">模拟内容根据本地知识点设计。先回答主问题，再回应面试官追问，最后查看要点和参考思路。回答只保存在当前页面。</p>';
      host.querySelectorAll('[data-interview]').forEach(button=>button.onclick=()=>{interviewSession={set:INTERVIEW_SETS[Number(button.dataset.interview)],index:0,answers:[],stage:'answer'};renderInterview()});return;
    }
    const session=interviewSession,round=session.set.rounds[session.index],last=session.index===session.set.rounds.length-1;
    const form=session.stage==='answer'
      ?'<div class="interview-compose"><label for="interview-response">你的回答</label><textarea id="interview-response" rows="7" placeholder="结合情境说明你的判断、行动、依据和风险处理。"></textarea><div class="interview-actions"><span>建议先口述，再记录思路</span><button class="button button-primary" id="interview-submit">提交回答，听取追问 →</button></div></div>'
      :session.stage==='followup'
      ?'<div class="interview-follow"><b>面试官追问</b><p>'+safe(round.follow)+'</p></div><div class="interview-compose"><label for="interview-followup-response">你会怎样回应这次追问？</label><textarea id="interview-followup-response" rows="5" placeholder="补充你的判断依据、验证步骤或风险处理方式。"></textarea><div class="interview-actions"><span>尽量联系题目中的具体情境</span><button class="button button-primary" id="interview-followup-submit">查看回答要点 →</button></div></div>'
      :'<div class="interview-your-answer"><h3>你的主问题回答</h3><p>'+safe(session.draft||'（未填写）')+'</p><h3>你的追问回应</h3><p>'+safe(session.followDraft||'（未填写）')+'</p></div><div class="interview-follow"><b>面试官追问</b><p>'+safe(round.follow)+'</p></div><article class="interview-answer"><h3>回答要点</h3><ul>'+round.points.map(point=>'<li>'+safe(point)+'</li>').join('')+'</ul><h3>参考思路</h3><p>'+safe(round.answer)+'</p></article><label class="interview-selfcheck"><input id="interview-selfcheck" type="checkbox"> 我已覆盖主要要点，能清楚说明理由</label><div class="interview-actions"><button class="button button-outline" id="interview-edit">重新作答</button><button class="button button-primary" id="interview-next">'+(last?'完成本场':'下一题')+' →</button></div>';
    host.innerHTML='<div class="interview-room"><div class="interview-toolbar"><button class="button button-outline" id="interview-back">← 面试场景</button><span>'+safe(session.set.title)+' · 第 '+(session.index+1)+' / '+session.set.rounds.length+' 题</span><button class="text-button" id="interview-reset">重新开始</button></div><div class="interview-progress"><span style="width:'+Math.round((session.index+1)/session.set.rounds.length*100)+'%"></span></div><div class="interviewer-bubble"><span class="interviewer-tag">面试官</span><p>'+safe(session.set.intro)+'</p><h2>'+safe(round.q)+'</h2></div>'+form+'</div>';
    $('#interview-back').onclick=()=>{interviewSession=null;renderInterview()};$('#interview-reset').onclick=()=>{interviewSession={set:session.set,index:0,answers:[],stage:'answer'};renderInterview()};
    if(session.stage==='answer')$('#interview-submit').onclick=()=>{const value=$('#interview-response').value.trim();if(value.length<12){toast('请补充判断依据和行动步骤后再提交');return}session.draft=value;session.stage='followup';renderInterview()};
    else if(session.stage==='followup')$('#interview-followup-submit').onclick=()=>{const value=$('#interview-followup-response').value.trim();if(value.length<8){toast('请先简要回应面试官的追问');return}session.followDraft=value;session.stage='review';renderInterview()};
    else{$('#interview-edit').onclick=()=>{session.stage='answer';renderInterview()};$('#interview-next').onclick=()=>{session.answers.push({answer:session.draft,followup:session.followDraft,checked:$('#interview-selfcheck').checked});if(!last){session.index++;session.stage='answer';session.draft='';session.followDraft='';renderInterview();return}const title=session.set.title;interviewSession=null;host.innerHTML='<div class="interview-finish"><div class="result-icon">✦</div><h2>本场模拟完成</h2><p>'+safe(title)+' 已完成。回想哪些回答有事实支撑、结构清楚，并说明了验证或风险判断。</p><button class="button button-primary" id="interview-again">选择其他场景 <span>→</span></button></div>';$('#interview-again').onclick=()=>renderInterview()}}
  }

  function exportBackup(){const blob=new Blob([JSON.stringify({format:'cexue-backup',version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`测学备份-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url);toast('学习备份已导出')}
  function importBackup(file){const reader=new FileReader();reader.onload=()=>{try{const raw=JSON.parse(reader.result),incoming=raw.data||raw;if(!Array.isArray(incoming.wrong)||!incoming.stats)throw new Error('格式不正确');data={...structuredClone(DEFAULTS),...incoming};persist();toast('备份导入成功');renderWrong();renderKnowledge()}catch{toast('文件无法识别，请选择测学导出的 JSON 备份')}};reader.readAsText(file)}
  function uploadKnowledge(file){const reader=new FileReader();reader.onload=()=>{const md=String(reader.result||'');if(!md.trim()){toast('文件内容为空');return}data.knowledge=md;data.knowledgeName=file.name.replace(/\.(md|markdown|txt)$/i,'');persist();renderKnowledge();renderHomeModules();toast('知识文档已载入本地知识库')};reader.readAsText(file,'UTF-8')}

  function applySidebarState(collapsed){
    const sidebar=$('.sidebar');
    if(!sidebar)return;
    sidebar.classList.toggle('is-collapsed',collapsed);
    const toggle=$('#sidebar-toggle');
    if(toggle){
      toggle.textContent=collapsed?'\u203a':'\u2039';
      toggle.setAttribute('aria-expanded',String(!collapsed));
      toggle.setAttribute('aria-label',collapsed?'\u5c55\u5f00\u5bfc\u822a':'\u6536\u8d77\u5bfc\u822a');
      toggle.title=collapsed?'\u5c55\u5f00\u5bfc\u822a':'\u6536\u8d77\u5bfc\u822a';
    }
  }
  function toggleSidebar(){
    const collapsed=!$('.sidebar')?.classList.contains('is-collapsed');
    try{localStorage.setItem('cexue.sidebarCollapsed',collapsed?'1':'0')}catch{}
    applySidebarState(collapsed);
  }
  function init(){const revision='2026-12-22-knowledge-v3';if(localStorage.getItem('cexue.knowledgeRevision')!==revision){if(data.knowledge){data.knowledge=null;data.knowledgeName=null;try{localStorage.setItem(STORE,JSON.stringify(data))}catch{}}localStorage.setItem('cexue.knowledgeRevision',revision)}const sidebarCollapsed=localStorage.getItem('cexue.sidebarCollapsed')==='1';applyTheme();applySidebarState(sidebarCollapsed);$('#sidebar-toggle').onclick=toggleSidebar;moduleOptions();applyReadingScale();renderHomeModules();renderStats();renderWrongBadge();
    $$('.nav-item').forEach(b=>b.onclick=()=>showView(b.dataset.view));$$('[data-go]').forEach(b=>b.onclick=()=>showView(b.dataset.go));
    $$('[data-quick]').forEach(b=>b.onclick=()=>{if(b.dataset.quick==='mixed'){scope='mixed';showView('practice');selectScope('mixed');startQuiz()}else if(b.dataset.quick==='wrong'){showView('wrong')}else showView('memo')});
    $$('.scope-option').forEach(b=>b.onclick=()=>selectScope(b.dataset.scope));$$('.quantity-choice').forEach(b=>b.onclick=()=>setQuantity(Number(b.dataset.count)));$('#custom-count').oninput=()=>{quantity=Number($('#custom-count').value)||30;$$('.quantity-choice').forEach(b=>b.classList.remove('selected'));questionMix(parseCount())};$('#module-select').onchange=()=>questionMix(parseCount());$('#start-quiz').onclick=()=>startQuiz();$('#practice-wrong').onclick=()=>startQuiz(true);
    $('#export-data').onclick=exportBackup;$('#import-backup').onclick=()=>$('#backup-upload').click();$('#backup-upload').onchange=e=>{if(e.target.files[0])importBackup(e.target.files[0]);e.target.value=''};$('#knowledge-upload').onchange=e=>{if(e.target.files[0])uploadKnowledge(e.target.files[0]);e.target.value=''};$('#reset-knowledge').onclick=()=>{data.knowledge=null;data.knowledgeName=null;persist();renderKnowledge();renderHomeModules();toast('已恢复项目内置知识文档')};
    $('#font-smaller').onclick=()=>changeReadingScale(-.1);$('#font-larger').onclick=()=>changeReadingScale(.1);
    $('#theme-toggle').onclick=toggleTheme;
    $('#custom-count').value='';setQuantity(30);selectScope('mixed');renderKnowledge();renderMemo();
    dbReady.then(db=>{if(!db)return;const tx=db.transaction('state','readonly'),request=tx.objectStore('state').get('main');request.onsuccess=()=>{if(request.result?.value&&!localStorage.getItem(STORE)){data={...structuredClone(DEFAULTS),...request.result.value};if(pruneRemovedModuleWrong())try{localStorage.setItem(STORE,JSON.stringify(data))}catch{}renderStats();renderWrongBadge();renderHomeModules();renderWrong();renderKnowledge();renderMemo()}else writeLocalDatabase()};request.onerror=()=>writeLocalDatabase()});
  }
  init();
  if('serviceWorker'in navigator){
    window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
  }
})();



