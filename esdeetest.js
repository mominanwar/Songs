setcps (130/60/4) 

BASSLINE: 
note("<e2 [ <f2 [f2 d2]>]>").struct("x*2 - - x@2 x x*2 -").sound("square").gain(0.15).lpf(1500).decay(0.5).hpf("<500 500 500 500 1000 1000 1000 2000>") 
.room(0.8).clip("<[0.8 0.4], [0.4 0.8 0.4]>").mask("<1@8 0@8>").color("red")
._punchcard({height: 50, width: 800})
ARP:
note("[c3, e4] [d4, f4] [b2, e4] <[b3, e4] [b4, e4] [a4, d4]>").struct("<[x@3 - x*<1 2>@2 - - ] [x*4]>").sound("gm_pad_halo").fast("<2>")
.when("<1@6 0@10>", x=> x.lpf(500).gain(saw.range(0,0.2).slow(2)).postgain(0.1)).when("<0@6 1@1 0@9>", x=> x.lpf(300).gain(0.4).postgain(0.1)).when("<0@7 1@9>", x=> x.lpf(10000)).postgain(0.3).distort(2).room(1).vib(5)
.when("<0@8 1@8>", x => x.sometimesBy(1,jux(rev)).sometimesBy(0.2,ply(2)).clip("<0.8 1 0.7>").gain(0.4).postgain(0.4)).ribbon(96, 16).color("green")._punchcard({height: 50, width: 800})
BEATDROP: 
 note("<e2 [ <f2 [f2 d2]>]>").struct("x*2 - - x@2 x x*2 -").fit().sound("saw, square").postgain(0.3).hpf(100).lpf(50000).decay(0.8).room(0.3).roomsize(5)
.release("<[0*4]@2 [0.2 0.2 0 0.2] [0.1 0 0 0.1]>").roomsize(1).clip("<[0.8 0.4], [0.4 0.8 0.4]>")
.sometimesBy(0.75, juxBy(1, rev)).sometimesBy(0.25, ply("2")).mask ("<0@8 1@8>").postgain(0.3).gain(0.3).color("blue")._punchcard({height: 50, width: 800})
KICK: 
s("<[bd bd bd bd] [bd]>").bank("rolandtr909").struct("<x*4 [x [x*2] x x]>").room(0.6).gain(0.4).lpf("<5000 1000>")
.lpenv("<5 10>" ).distort(3).postgain(0.5).mask("<0@8 1@8>")._scope({height: 50, width: 800}) 
VOX:
s("4raws").slice(30, "<2 2 2 2>").cpm(130).note(40)
//.mask("<0@8 1@8>")
._punchcard()

/* @title eeeeeeee @by Momin */
