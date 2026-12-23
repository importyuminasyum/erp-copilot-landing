// Set only to a separately hosted, approved, read-only portal.
const portal = ''
Vue.createApp({
 data:()=>({
 portal,menu:false,mode:location.hash==='#quality'?1:0,dim:2,angle:-12,step:3,lot:1,stage:0,values:[1.4,0.6],
 popup:'',shot:0,record:[],part:'',query:'',page:0,status:'',parts:[...new Set(records.map(r=>r[0]))],
 features:[
 ['도면 변경 추적','설계 변경부터 출하 전표까지','M16 3 29 10 16 17 3 10Z M3 16 16 23 29 16 M3 22 16 29 29 22'],
 ['성적서 검토','측정값 판정과 모의 승인','M6 3H20L26 9V29H6Z M19 3V10H26 M10 18L14 22 22 14'],
 ['실측 데이터 탐색','NIST 측정값 4,229건','M4 3V28H30 M10 23V15 M17 23V6 M24 23V11']],
 steps:[
 ['설계','JM-3','설계팀에서 JM-3 도면 변경을 요청했습니다. 변경 통지와 배포 기록을 차례로 확인하세요.'],
 ['승인','ECN','11월 10일 오전 9시, 변경 통지 ECN-2611-004가 승인됐습니다.'],
 ['배포','Rev B','11월 10일 오후 2시에 Rev B가 배포됐습니다. Rev C는 배포 대기 중입니다.'],
 ['생산','3건','생산 3건 중 1건에 이전 도면이 사용됐습니다. 아래에서 생산 건을 선택해 적용 여부를 비교하세요.'],
 ['출하','2건 확인','SIM-JM-02의 출하 근거가 부족합니다. 실제 출하 여부는 영업팀 전표로 확인해야 합니다.']],
 lots:[['Rev B','세종오토부품'],['Rev A',''],['Rev B','한강정밀기계']],
 shots:[['home','내 업무'],['3d','3D 부서 현황'],['detail','3D 문서 경로'],['steps','2D 문서 근거'],['tour6','AI 답변'],['tour7','도면 대조'],['tour8','출하 미확인'],['tour9','출하 확인']],
 teams:[['설계팀','최신 도면 확인','변경 요청과 승인 시점, 배포 이력을 순서대로 확인합니다.'],['생산팀','작업 지시 대조','생산을 시작할 때 유효했던 도면과 실제 사용한 도면을 비교합니다.'],['품질팀','검사 근거 검토','원본 성적서와 측정값을 비교하고 불합격 부품의 LOT를 추적합니다.'],['영업팀','출하 고객 추적','제품 시리얼을 출하 전표와 대조하고 확인이 필요한 건을 구분합니다.']],
 faq:[
 ['실제 서비스의 구성은 어떻게 되나요?','Vue 3 화면에서 Django REST Framework를 통해 ERPNext 문서를 조회합니다. 부서 간 문서 관계는 2D와 3D로 탐색할 수 있습니다. 전용 환경에서는 사용자의 ERP 권한에 따라 열람 범위가 달라집니다.'],
 ['AI가 검사 결과를 결정하나요?','검사 기준과 측정값을 규칙으로 비교합니다. 에이전트는 판정 근거를 설명하고 재검사 등 다음 조치를 안내합니다. 원본에서 추출한 값은 담당자가 다시 확인합니다.'],
 ['공개 데모와 전용 환경은 어떻게 다른가요?','공개 데모는 브라우저에서 예시 답변과 모의 승인, 실측 자료 검색을 제공합니다. 실제 로그인, 파일 업로드와 ERP 저장은 연결하지 않았습니다. 영상은 별도 환경에서 촬영했습니다.'],
 ['도입 전에 무엇을 확인해야 하나요?','전용 서버에서 읽기 전용으로 시작합니다. 회사의 문서 양식과 부서별 접근 권한을 확인하고, 쓰기 기능은 등록자와 승인자를 분리해 검증합니다. 승인 시 생성하는 품질검사 초안과 비공개 첨부는 최종 제출 전 기록입니다.']]
 }),
 computed:{
 ready(){return this.valid(0)&&this.valid(1)},
 filtered(){const q=this.query.toLowerCase();return records.filter(r=>(!this.part||this.part===r[0])&&(!this.status||(this.status==='check'?r[5]:r[4]===this.status))&&(!q||[r[0],r[1],r[8]].join(' ').toLowerCase().includes(q)))}
 },
 watch:{filtered(){this.page=0}},
 mounted(){window.addEventListener('hashchange',()=>{if(['#quality','#flow','#agent'].includes(location.hash))this.choose(location.hash==='#quality'?1:0)});this.$nextTick(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())},
 methods:{
 valid(i){return Number.isFinite(this.values[i])&&this.values[i]>=0},
 reset(){this.values=[1.4,0.6];this.stage=0},
 choose(i){this.menu=false;this.mode=i},
 show(type){this.popup=type;this.$refs.modal.showModal()},
 movie(){this.show('video')},openShot(j){this.shot=j;this.show('shot')},view(r){this.record=r;this.show('record')}
 }
}).mount('#app')
