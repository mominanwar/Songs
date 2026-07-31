setcpm(30)

samples({
  camera_flash: '360_camera_flash.wav',
  vox: '360_vocals.wav'
}, 'https://raw.githubusercontent.com/kai-xi/360/main/samples/',
       'github:switchangel/pad');


$DRUMS: stack(
  arrange(
   [2, silence],
   [4, s("<[bd:5 bd:6]*2>")],
   [999, arrange([4,s("<[bd:5 bd:6]*2 [bd:6 bd:2 bd:0 bd:0], [pink pink]*2>").jux(rev)], [4, s("<[bd:5 bd:6]*2>")])]
 )
  .vib(100)
  .lpf(1000)
  .bank("RolandTR909")
  .color("blue"),
  
  s("[- oh*2]*2 oh*4")
  .speed(slider(20, 1,20))
  .fast(1)
  // .sustain(slider(0.688, 0,1))
  .hpf(slider(1000, 0,1000))
  .hpf("<7500 10000 10000>")
  .bank("RolandTR707")
  .color("red"),

  s("<hh*8 hh*2> -, <brown -> -")
  .speed(slider(8, 1,20))
  .decay(slider(454, 0,1000))
  .sustain(slider(750, 0,1000))
  .hpf("<7500 10000>")
  .coarse(1)
  .gain(2)
  .vib(10)
  .color("green")
)
._punchcard({width: 1000, height: 250})
._scope()

.decay("[1 1 1 0.7 0.1]")

const softBassEffect = register('softBassEffect', (pat) => pat
    .sound("square")
    .coarse("<2 3>")
    .lpf("<10000 10000 2000 5000>")
    .fast(2)
    .gain("<0.3 0.3>")
)

const hardBassEffect = register('hardBassEffect', (pat) => pat
    .jux(rev)
    .sound("square, sawtooth")
    .coarse("<[1] [1.5]>")
    .gain("[0.6 0.5 0.4 0.4 0.4] [0.5]")
    .decay("[1 1 1 0.7 0.1]")
                               )
  
$BASS: 
 arrange(
   [2, silence],
   [4, 
    note("<[a1 a2]*2/2 [b1 b2]>").stack(note("<[c3]*2/2 [d3]>"))
    .softBassEffect()
   ],
   [999, 
    arrange([8,
             note("<[a1@3 a2*2]*2 [b1@2*2 a2*2@1 [f2@4[ [- b1@16]]]] >").hardBassEffect()
            ], 
            [4,
             note("<[a1 a2]*2/2 [b1 b2]>").stack(note("<[c3]*2/2 [d3]>"))
    .softBassEffect()
            ]
           )
   ]
   )
 .color("red blue magenta")

 ._punchcard({width: 1000, height: 250})
 ._scope()

let buildup = s("vox").slice(32, "<6 6>");

$CHAR:
  arrange(
    [4, silence],
    [2, buildup
     .gain(saw.range(0.25,0.75).fast(2))
     .lpf(saw.range(7500,10000).fast(2))
    ],
    [999, s("vox")
  .slice
  (32, "<6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31>")
     .coarse(2)
     // .hpf(slider(0, 0,1000))
     .lpf(slider(10000, 0,10000))
     // .decay(0.7)
    ]
  )
  .color("green")
  ._scope()




// $VOCALS: 
// // stack(
//   arrange(
//     [2, s("vox_chop_4")],
//     [99, s("swpad:3")
//      .scrub("{0.33@4*2}")
//      .stack(
//     s("swpad:1").scrub("{0.8@2}"),
//     s("swpad:0").scrub("{0.1!2 .25!3}"),
//    )
//     ]
//   )
// )
// arrange(
//   [2,silence],
//   [4, 
//    s("swpad:3").scrub("{0.33@4*2}").stack(s("swpad:1").scrub("{0.8@2}"))]
// )

/*
  @title Momin Club Remix
  @by Momin
  @details ye
*/

