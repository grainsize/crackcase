# 3화 v2 전용 패치
import re as _re
s=s.replace('<span id="timer">15:00</span>','<span id="timer">30:00</span>')
s=_re.sub(r'<p>해저 3,700 m\. 잔해밭과 잠수정 주변을.*?</p>','<p>해저 약 3,800 m. 진흙에 묻힌 옆판을 음파로 재고, 작은 틈으로 들어온 물의 양을 계산하고, 회수한 리벳의 슬래그를 현미경으로 세고, 선체 강판을 오늘날 강과 나란히 충격 시험하세요. 제한 시간은 30분. 마지막 원격 청문회에서는 엉터리 주장마다 분석 결과를 내밀어 뒤집어야 합니다. 이 사건은 지금도 논쟁이 이어지는 사건입니다.</p>\n    <div class="diff" id="diff" role="radiogroup" aria-label="난이도"><button type="button" data-d="n" role="radio"><b>일반</b><small>그래프와 표에서 읽어 답합니다.</small></button><button type="button" data-d="e" role="radio"><b>공학도</b><small>유입량, 점 계수, Mn/S를 직접 계산합니다.</small></button></div>',s,count=1)
s=s.replace("s:'배는 왜 그렇게 빨리 물에 잠겼을까. 쓸 수 있는 조사 점수는 8점이다.'}","s:'제한 시간은 30분. 배는 왜 그렇게 빨리 물에 잠겼을까.'}")
s=s.replace("toolLid.userData.torch.visible=!has('torch');","toolLid.userData.torch.visible=!flags.locker;")
s=s.replace('3,700 m','약 3,800 m')
