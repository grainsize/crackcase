# 휴대폰·아이패드 마무리: 가로 화면 시작 카드 압축, 노치(안전 영역), iOS 길게 누르기·튕김 방지
a='<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">'
assert s.count(a)==1
s=s.replace(a,'<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no, viewport-fit=cover">\n<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">',1)
s=s.replace('</head>','''<style>
html,body{overscroll-behavior:none}
#gl,canvas,#stick,#tbtn,#btns,#mmap{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
button,a{touch-action:manipulation}
#top,#stick{transform:translateX(env(safe-area-inset-left,0px))}
#btns,#mmap{transform:translateX(calc(-1 * env(safe-area-inset-right,0px)))}
#tbtn{transform:translate(calc(-1 * env(safe-area-inset-right,0px)),calc(-1 * env(safe-area-inset-bottom,0px)))}
#stick{bottom:calc(18px + env(safe-area-inset-bottom,0px))}
@media (max-height:520px){
 #title .card{max-width:880px;padding:12px 18px}
 #title h1{font-size:1.7rem}
 #title .sub{font-size:.82rem;margin:4px 0 6px;line-height:1.4}
 #title .card>p:not(.sub){font-size:.82rem;line-height:1.4;margin:0}
 .diff{margin:8px 0 4px} .diff button{padding:6px 10px;min-width:120px} .diff button small{display:none}
 #title .row{margin-top:8px}
 #bResume{margin-bottom:6px}
}
</style>
</head>''',1)
