(() => {
  // --- 상수 및 셀렉터 정의 ------------------------------------------------
  const WORK_MINUTES_PER_DAY = 8 * 60; // 하루 기준 근무 분
  const SELECTORS = {
    DATE_CELLS: '.htBlock-scrollTable_day:not(.htBlock-scrollTable_sunday):not(.htBlock-scrollTable_saturday)',
    NORMAL_TABLE: '.htBlock-normalTable.specific-table',
    TOTAL_WORK_CELL: 'td.custom1',
    ROWS: '.htBlock-adjastableTableF_inner table tbody tr',
    START_TIME: 'td.start_end_timerecord[data-ht-sort-index="START_TIMERECORD"] p',
    FULL_DATE: 'td[data-ht-sort-index="FULL_DATE"] p',
  };

  // --- 상태 값 저장 변수 --------------------------------------------------
  let inputMin = 0; // 시간 조정 입력(분)
  let inputWorkMin = 0; // 근무 시간 조정 입력(분)

  // --- 유틸리티 함수 ------------------------------------------------------
  // 숫자를 두 자리 문자열로 변환
  const padZero = num => String(num).padStart(2, '0');

  // 분 단위 값을 "H.MM" 형식 문자열로 변환
  const formatHdotM = mins => {
    const sign = mins < 0 ? '-' : '';
    const abs = Math.abs(mins);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return `${sign}${h}.${padZero(m)}`;
  };

  // "H.MM" 형식 문자열을 분 단위 숫자로 변환
  const parseHdotM = time => {
    if (!time) return 0;
    const str = typeof time === 'number' ? String(time) : time;
    const sign = str.startsWith('-') ? -1 : 1;
    const [hPart = '0', mPart = '0'] = str.replace('-', '').split('.');
    return sign * (Number(hPart) * 60 + Number(mPart));
  };

  // --- 데이터 조회 함수 --------------------------------------------------
  // 테이블 행 목록 반환
  const getRows = () => Array.from(document.querySelectorAll(SELECTORS.ROWS));

  // 이번 달 평일 기준 총 근무 분 계산
  const getWorkMins = () => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const year = yesterday.getFullYear();
    const monthStart = new Date(year, yesterday.getMonth(), 1);
    return (
      getRows().filter(row => {
        const cell = row.querySelector(SELECTORS.DATE_CELLS);
        if (!cell) return false;
        const match = cell.textContent.trim().match(/(\d{2})\/(\d{2})/);
        if (!match) return false;
        const rowDate = new Date(year, +match[1] - 1, +match[2]);
        return rowDate >= monthStart && rowDate <= yesterday;
      }).length * WORK_MINUTES_PER_DAY
    );
  };

  // 총 출근 시간(분) 조회
  const getTotalWorkMins = () => {
    const cell = document.querySelector(SELECTORS.TOTAL_WORK_CELL);
    if (!cell) return 0;
    const [h, m = 0] = cell.textContent.trim().split('.').map(Number);
    return h * 60 + m;
  };

  // 어제 날짜 기준 출근/기본 퇴근 시간 조회
  const getTodayWorkTime = () => {
    // const yesterday = new Date(today);
    // yesterday.setDate(today.getDate() - 1);
    // const dd = String(yesterday.getDate()).padStart(2, '0');
    // const mm = String(yesterday.getMonth() + 1).padStart(2, '0');

    const today = new Date();
    const mm = padZero(today.getMonth() + 1);
    const dd = padZero(today.getDate());
    const target = `${mm}/${dd}`;
    const row = getRows().find(r => r.querySelector(SELECTORS.FULL_DATE)?.textContent.trim().startsWith(target));
    if (!row) return { startTime: '', baseEndTime: '' };

    const text = row.querySelector(SELECTORS.START_TIME)?.textContent;
    const start = text?.match(/\d{1,2}:\d{2}/)?.[0] || '';
    const [h, min] = start.split(':').map(Number);
    const d = new Date();
    d.setHours(h + 9, min);
    let baseEnd = '';
    if (!isNaN(d.getTime())) {
      baseEnd = `${padZero(d.getHours())}:${padZero(d.getMinutes())}`;
    }
    return { startTime: start, baseEndTime: baseEnd };
  };

  // --- 계산 함수 ----------------------------------------------------------
  // 남은 필요 시간 계산
  const calcRemainingWorkTime = (workMins, totalWork) => formatHdotM(workMins - totalWork - inputMin);

  // 퇴근 시간(문자열) 계산
  const calcEndTime = baseEnd => {
    if (baseEnd === '') return baseEnd;
    const [h, m] = baseEnd.split(':').map(Number);
    const d = new Date();
    d.setHours(h, m);
    d.setMinutes(d.getMinutes() + inputWorkMin);
    return `${padZero(d.getHours())}:${padZero(d.getMinutes())}`;
  };

  // --- UI 생성 및 삽입 --------------------------------------------------
  const insertWorkTable = (workHours, remaining, startTime, endTime) => {
    const container = document.querySelector(SELECTORS.NORMAL_TABLE);
    if (!container) return;
    const html = `
      <h5 class="htBlock-box_caption">必要労働時間</h5>
      <div class="htBlock-normalTable specific-table">
        <table class="specific-table_800">
          <thead>
            <tr>
              <th><p>労働基準時間(昨日まで)</p></th>
              <th><p>残り必要時間</p></th>
              <th><p>時間調整</p></th>
              <th><p>今日出勤時間</p></th>
              <th><p>今日退勤時間</p></th>
              <th><p>勤務時間調整</p></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${workHours}</td>
              <td class="remaining-time">${remaining}</td>
              <td><input type="number" step="0.01" class="time-adjustment" value="0.00" style="width:80px"></td>
              <td>${startTime}</td>
              <td class="end-time">${endTime}</td>
              <td><input type="number" step="0.01" class="work-time-adjustment" value="0.00" style="width:80px"></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    container.parentNode.insertBefore(wrapper, container.nextSibling);

    // 숫자 입력 스핀 버튼 제거
    const style = document.createElement('style');
    style.textContent = `
      input[type=number]::-webkit-inner-spin-button,
      input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
      input[type=number] { -moz-appearance: textfield; appearance: textfield; }
    `;
    document.head.appendChild(style);
  };

  // --- 이벤트 핸들러 설정 ------------------------------------------------
  const setupAdjustmentHandlers = (workMins, totalWork, baseEnd) => {
    const remCell = document.querySelector('.remaining-time');
    const endCell = document.querySelector('.end-time');
    const adjustments = [
      {
        selector: '.time-adjustment',
        onChange: val => {
          inputMin = val;
          remCell.textContent = calcRemainingWorkTime(workMins, totalWork);
        },
      },
      {
        selector: '.work-time-adjustment',
        onChange: val => {
          inputWorkMin = val;
          endCell.textContent = calcEndTime(baseEnd);
        },
      },
    ];
    adjustments.forEach(({ selector, onChange }) => {
      const el = document.querySelector(selector);
      if (!el) return;
      const update = () => onChange(parseHdotM(el.value));
      ['blur', 'change'].forEach(ev => el.addEventListener(ev, update));
      el.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          const delta = e.key === 'ArrowUp' ? 1 : -1;
          const current = selector === '.time-adjustment' ? inputMin : inputWorkMin;
          el.value = formatHdotM(current + delta);
          update();
        }
      });
      el.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          update();
        }
      });
      // 숫자 및 마이너스, 소수점만 허용
      el.addEventListener('input', e => {
        e.target.value = e.target.value.replace(/[^\d\.-]/g, '').slice(0, 6);
      });
    });
  };

  // --- 초기화 실행 --------------------------------------------------------
  (function init() {
    const workMins = getWorkMins();
    const totalWork = getTotalWorkMins();
    const { startTime, baseEndTime } = getTodayWorkTime();
    inputMin = 0;
    inputWorkMin = 0;
    const remaining = calcRemainingWorkTime(workMins, totalWork);
    const endTime = calcEndTime(baseEndTime);
    insertWorkTable(formatHdotM(workMins), remaining, startTime, endTime);
    setupAdjustmentHandlers(workMins, totalWork, baseEndTime);
  })();
})();
