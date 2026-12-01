# 2·3화 쿼터뷰 높이(1화와 비슷하게 낮게, 배 위라 조금만 더 높게)
a="let qvYaw=Math.PI, qvT=Math.PI, qvD=9.5, qvP=.6;"
assert s.count(a)==1
s=s.replace(a,"let qvYaw=Math.PI, qvT=Math.PI, qvD=(innerHeight>innerWidth?10.5:8), qvP=.44;",1)
s=s.replace("look.lerp(v3.set(player.pos.x,player.pos.y+.9,player.pos.z),k); fadeOccluders(); }","look.lerp(v3.set(player.pos.x,player.pos.y+1.3,player.pos.z),k); fadeOccluders(); }",1)
