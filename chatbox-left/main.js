// ==========================================================================
// 1. ตั้งค่า Emote ช่อง YouTube ของตัวเอง (Custom Member Emotes)
// วิธีหาลิงก์: เปิดแชท YouTube ในเบราว์เซอร์ -> คลิกขวาที่ Emote -> Copy image address
// ทริค: ถ้าท้ายลิงก์เป็น =w24-h24-c-k-nd แนะนำเปลี่ยนเป็น =w96-h96-c-k-nd เพื่อให้คมชัดตอนขยายใหญ่
// ==========================================================================
const CHANNEL_EMOTES = {

};

// Emote พื้นฐานของระบบ YouTube Live Chat
const YOUTUBE_GLOBAL_EMOTES = {
    ':hand-pink-waving:': 'https://yt3.ggpht.com/KOxdr_z3A5h1Gb7kqnxqOCnbZrBmxI2B_tRQ453BhTWUhYAlpg5ZP8IKEBkcvRoY8grY91Q=s48-c',
    ':face-blue-smiling:': 'https://yt3.ggpht.com/cktIaPxFwnrPwn-alHvnvedHLUJwbHi8HCK3AgbHpphrMAW99qw0bDfxuZagSY5ieE9BBrA=s48-c',
    ':face-red-droopy-eyes:': 'https://yt3.ggpht.com/oih9s26MOYPWC_uL6tgaeOlXSGBv8MMoDrWzBt-80nEiVSL9nClgnuzUAKqkU9_TWygF6CI=s48-c',
    ':face-purple-crying:': 'https://yt3.ggpht.com/g6_km98AfdHbN43gvEuNdZ2I07MmzVpArLwEvNBwwPqpZYzszqhRzU_DXALl11TchX5_xFE=s48-c',
    ':text-green-game-over:': 'https://yt3.ggpht.com/cr36FHhSiMAJUSpO9XzjbOgxhtrdJNTVJUlMJeOOfLOFzKleAKT2SEkZwbqihBqfTXYCIg=s48-c',
    ':person-turqouise-waving:': 'https://yt3.ggpht.com/uNSzQ2M106OC1L3VGzrOsGNjopboOv-m1bnZKFGuh0DxcceSpYHhYbuyggcgnYyaF3o-AQ=s48-c',
    ':face-green-smiling:': 'https://yt3.ggpht.com/G061SAfXg2bmG1ZXbJsJzQJpN8qEf_W3f5cb5nwzBYIV58IpPf6H90lElDl85iti3HgoL3o=s48-c',
    ':face-orange-frowning:': 'https://yt3.ggpht.com/Ar8jaEIxzfiyYmB7ejDOHba2kUMdR37MHn_R39mtxqO5CD4aYGvjDFL22DW_Cka6LKzhGDk=s48-c',
    ':eyes-purple-crying:': 'https://yt3.ggpht.com/FrYgdeZPpvXs-6Mp305ZiimWJ0wV5bcVZctaUy80mnIdwe-P8HRGYAm0OyBtVx8EB9_Dxkc=s48-c',
    ':face-fuchsia-wide-eyes:': 'https://yt3.ggpht.com/zdcOC1SMmyXJOAddl9DYeEFN9YYcn5mHemJCdRFQMtDuS0V-IyE-5YjNUL1tduX1zs17tQ=s48-c',
    ':cat-orange-whistling:': 'https://yt3.ggpht.com/0ocqEmuhrKCK87_J21lBkvjW70wRGC32-Buwk6TP4352CgcNjL6ug8zcsel6JiPbE58xhq5g=s48-c',
    ':face-blue-wide-eyes:': 'https://yt3.ggpht.com/2Ht4KImoWDlCddiDQVuzSJwpEb59nZJ576ckfaMh57oqz2pUkkgVTXV8osqUOgFHZdUISJM=s48-c',
    ':face-orange-raised-eyebrow:': 'https://yt3.ggpht.com/JbCfmOgYI-mO17LPw8e_ycqbBGESL8AVP6i7ZsBOVLd3PEpgrfEuJ9rEGpP_unDcqgWSCg=s48-c',
    ':face-fuchsia-tongue-out:': 'https://yt3.ggpht.com/EURfJZi_heNulV3mfHzXBk8PIs9XmZ9lOOYi5za6wFMCGrps4i2BJX9j-H2gK6LIhW6h7sY=s48-c',
    ':face-orange-biting-nails:': 'https://yt3.ggpht.com/HmsXEgqUogkQOnL5LP_FdPit9Z909RJxby-uYcPxBLNhaPyqPTcGwvGaGPk2hzB_cC0hs_pV=s48-c',
    ':face-red-heart-shape:': 'https://yt3.ggpht.com/I0Mem9dU_IZ4a9cQPzR0pUJ8bH-882Eg0sDQjBmPcHA6Oq0uXOZcsjPvPbtormx91Ha2eRA=s48-c',
    ':face-fuchsia-poop-shape:': 'https://yt3.ggpht.com/_xlyzvSimqMzhdhODyqUBLXIGA6F_d5en2bq-AIfc6fc3M7tw2jucuXRIo5igcW3g9VVe3A=s48-c',
    ':face-purple-wide-eyes:': 'https://yt3.ggpht.com/5RDrtjmzRQKuVYE_FKPUHiGh7TNtX5eSNe6XzcSytMsHirXYKunxpyAsVacTFMg0jmUGhQ=s48-c',
    ':glasses-purple-yellow-diamond:': 'https://yt3.ggpht.com/EnDBiuksboKsLkxp_CqMWlTcZtlL77QBkbjz_rLedMSDzrHmy_6k44YWFy2rk4I0LG6K2KI=s48-c',
    ':face-pink-tears:': 'https://yt3.ggpht.com/RL5QHCNcO_Mc98SxFEblXZt9FNoh3bIgsjm0Kj8kmeQJWMeTu7JX_NpICJ6KKwKT0oVHhAA=s48-c',
    ':body-blue-raised-arms:': 'https://yt3.ggpht.com/2Jds3I9UKOfgjid97b_nlDU4X2t5MgjTof8yseCp7M-6ZhOhRkPGSPfYwmE9HjCibsfA1Uzo=s48-c',
    ':hand-orange-covering-eyes:': 'https://yt3.ggpht.com/y8ppa6GcJoRUdw7GwmjDmTAnSkeIkUptZMVQuFmFaTlF_CVIL7YP7hH7hd0TJbd8p9w67IM=s48-c',
    ':trophy-yellow-smiling:': 'https://yt3.ggpht.com/7tf3A_D48gBg9g2N0Rm6HWs2aqzshHU4CuVubTXVxh1BP7YDBRC6pLBoC-ibvr-zCl_Lgg=s48-c',
    ':eyes-pink-heart-shape:': 'https://yt3.ggpht.com/5vzlCQfQQdzsG7nlQzD8eNjtyLlnATwFwGvrMpC8dgLcosNhWLXu8NN9qIS3HZjJYd872dM=s48-c',
    ':face-turquoise-covering-eyes:': 'https://yt3.ggpht.com/H2HNPRO8f4SjMmPNh5fl10okSETW7dLTZtuE4jh9D6pSmaUiLfoZJ2oiY-qWU3Owfm1IsXg=s48-c',
    ':hand-green-crystal-ball:': 'https://yt3.ggpht.com/qZfJrWDEmR03FIak7PMNRNpMjNsCnOzD9PqK8mOpAp4Kacn_uXRNJNb99tE_1uyEbvgJReF2=s48-c',
    ':face-turquoise-drinking-coffee:': 'https://yt3.ggpht.com/myqoI1MgFUXQr5fuWTC9mz0BCfgf3F8GSDp06o1G7w6pTz48lwARjdG8vj0vMxADvbwA1dA=s48-c',
    ':body-green-covering-eyes:': 'https://yt3.ggpht.com/UR8ydcU3gz360bzDsprB6d1klFSQyVzgn-Fkgu13dIKPj3iS8OtG1bhBUXPdj9pMwtM00ro=s48-c',
    ':goat-turquoise-white-horns:': 'https://yt3.ggpht.com/jMnX4lu5GnjBRgiPtX5FwFmEyKTlWFrr5voz-Auko35oP0t3-zhPxR3PQMYa-7KhDeDtrv4=s48-c',
    ':hand-purple-blue-peace:': 'https://yt3.ggpht.com/-sC8wj6pThd7FNdslEoJlG4nB9SIbrJG3CRGh7-bNV0RVfcrJuwiWHoUZ6UmcVs7sQjxTg4=s48-c',
    ':face-blue-question-mark:': 'https://yt3.ggpht.com/Wx4PMqTwG3f4gtR7J9Go1s8uozzByGWLSXHzrh3166ixaYRinkH_F05lslfsRUsKRvHXrDk=s48-c',
    ':face-blue-covering-eyes:': 'https://yt3.ggpht.com/kj3IgbbR6u-mifDkBNWVcdOXC-ut-tiFbDpBMGVeW79c2c54n5vI-HNYCOC6XZ9Bzgupc10=s48-c',
    ':face-purple-smiling-fangs:': 'https://yt3.ggpht.com/k1vqi6xoHakGUfa0XuZYWHOv035807ARP-ZLwFmA-_NxENJMxsisb-kUgkSr96fj5baBOZE=s48-c',
    ':face-purple-sweating:': 'https://yt3.ggpht.com/tRnrCQtEKlTM9YLPo0vaxq9mDvlT0mhDld2KI7e_nDRbhta3ULKSoPVHZ1-bNlzQRANmH90=s48-c',
    ':face-purple-smiling-tears:': 'https://yt3.ggpht.com/MJV1k3J5s0hcUfuo78Y6MKi-apDY5NVDjO9Q7hL8fU4i0cIBgU-cU4rq4sHessJuvuGpDOjJ=s48-c',
    ':face-blue-star-eyes:': 'https://yt3.ggpht.com/m_ANavMhp6cQ1HzX0HCTgp_er_yO2UA28JPbi-0HElQgnQ4_q5RUhgwueTpH-st8L3MyTA=s48-c',
    ':face-blue-heart-eyes:': 'https://yt3.ggpht.com/M9tzKd64_r3hvgpTSgca7K3eBlGuyiqdzzhYPp7ullFAHMgeFoNLA0uQ1dGxj3fXgfcHW4w=s48-c',
    ':face-blue-three-eyes:': 'https://yt3.ggpht.com/nSQHitVplLe5uZC404dyAwv1f58S3PN-U_799fvFzq-6b3bv-MwENO-Zs1qQI4oEXCbOJg=s48-c',
    ':face-blue-droopy-eyes:': 'https://yt3.ggpht.com/hGPqMUCiXGt6zuX4dHy0HRZtQ-vZmOY8FM7NOHrJTta3UEJksBKjOcoE6ZUAW9sz7gIF_nk=s48-c',
    ':planet-orange-purple-ring:': 'https://yt3.ggpht.com/xkaLigm3P4_1g4X1JOtkymcC7snuJu_C5YwIFAyQlAXK093X0IUjaSTinMTLKeRZ6280jXg=s48-c',
    ':face-turquoise-speaker-shape:': 'https://yt3.ggpht.com/WTFFqm70DuMxSC6ezQ5Zs45GaWD85Xwrd9Sullxt54vErPUKb_o0NJQ4kna5m7rvjbRMgr3A=s48-c',
    ':octopus-red-waving:': 'https://yt3.ggpht.com/L9Wo5tLT_lRQX36iZO_fJqLJR4U74J77tJ6Dg-QmPmSC_zhVQ-NodMRc9T0ozwvRXRaT43o=s48-c',
    ':pillow-turquoise-hot-chocolate:': 'https://yt3.ggpht.com/cAR4cehRxbn6dPbxKIb-7ShDdWnMxbaBqy2CXzBW4aRL3IqXs3rxG0UdS7IU71OEU7LSd20q=s48-c',
    ':hourglass-purple-sand-orange:': 'https://yt3.ggpht.com/MFDLjasPt5cuSM_tK5Fnjaz_k08lKHdX_Mf7JkI6awaHriC3rGL7J_wHxyG6PPhJ8CJ6vsQ=s48-c',
    ':fish-orange-wide-eyes:': 'https://yt3.ggpht.com/iQLKgKs7qL3091VHgVgpaezc62uPewy50G_DoI0dMtVGmQEX5pflZrUxWfYGmRfzfUOOgJs=s48-c',
    ':popcorn-yellow-striped-smile:': 'https://yt3.ggpht.com/TW_GktV5uVYviPDtkCRCKRDrGlUc3sJ5OHO81uqdMaaHrIQ5-sXXwJfDI3FKPyv4xtGpOlg=s48-c',
    ':penguin-blue-waving-tear:': 'https://yt3.ggpht.com/p2u7dcfZau4_bMOMtN7Ma8mjHX_43jOjDwITf4U9adT44I-y-PT7ddwPKkfbW6Wx02BTpNoC=s48-c',
    ':clock-turquoise-looking-up:': 'https://yt3.ggpht.com/tDnDkDZykkJTrsWEJPlRF30rmbek2wcDcAIymruOvSLTsUFIZHoAiYTRe9OtO-80lDfFGvo=s48-c',
    ':face-red-smiling-live:': 'https://yt3.ggpht.com/14Pb--7rVcqnHvM7UlrYnV9Rm4J-uojX1B1kiXYvv1my-eyu77pIoPR5sH28-eNIFyLaQHs=s48-c',
    ':hands-yellow-heart-red:': 'https://yt3.ggpht.com/qWSu2zrgOKLKgt_E-XUP9e30aydT5aF3TnNjvfBL55cTu1clP8Eoh5exN3NDPEVPYmasmoA=s48-c',
    ':volcano-green-lava-orange:': 'https://yt3.ggpht.com/_IWOdMxapt6IBY5Cb6LFVkA3J77dGQ7P2fuvYYv1-ahigpVfBvkubOuGLSCyFJ7jvis-X8I=s48-c',
    ':person-turquoise-waving-speech:': 'https://yt3.ggpht.com/gafhCE49PH_9q-PuigZaDdU6zOKD6grfwEh1MM7fYVs7smAS_yhYCBipq8gEiW73E0apKTzi=s48-c',
    ':face-orange-tv-shape:': 'https://yt3.ggpht.com/EVK0ik6dL5mngojX9I9Juw4iFh053emP0wcUjZH0whC_LabPq-DZxN4Jg-tpMcEVfJ0QpcJ4=s48-c',
    ':face-blue-spam-shape:': 'https://yt3.ggpht.com/hpwvR5UgJtf0bGkUf8Rn-jTlD6DYZ8FPOFY7rhZZL-JHj_7OPDr7XUOesilRPxlf-aW42Zg=s48-c',
    ':face-fuchsia-flower-shape:': 'https://yt3.ggpht.com/o9kq4LQ0fE_x8yxj29ZeLFZiUFpHpL_k2OivHbjZbttzgQytU49Y8-VRhkOP18jgH1dQNSVz=s48-c',
    ':person-blue-holding-pencil:': 'https://yt3.ggpht.com/TKgph5IHIHL-A3fgkrGzmiNXzxJkibB4QWRcf_kcjIofhwcUK_pWGUFC4xPXoimmne3h8eQ=s48-c',
    ':body-turquoise-yoga-pose:': 'https://yt3.ggpht.com/GW3otW7CmWpuayb7Ddo0ux5c-OvmPZ2K3vaytJi8bHFjcn-ulT8vcHMNcqVqMp1j2lit2Vw=s48-c',
    ':location-yellow-teal-bars:': 'https://yt3.ggpht.com/YgeWJsRspSlAp3BIS5HMmwtpWtMi8DqLg9fH7DwUZaf5kG4yABfE1mObAvjCh0xKX_HoIR23=s48-c',
    ':person-turquoise-writing-headphones:': 'https://yt3.ggpht.com/DC4KrwzNkVxLZa2_KbKyjZTUyB9oIvH5JuEWAshsMv9Ctz4lEUVK0yX5PaMsTK3gGS-r9w=s48-c',
    ':person-turquoise-wizard-wand:': 'https://yt3.ggpht.com/OiZeNvmELg2PQKbT5UCS0xbmsGbqRBSbaRVSsKnRS9gvJPw7AzPp-3ysVffHFbSMqlWKeQ=s48-c',
    ':person-blue-eating-spaghetti:': 'https://yt3.ggpht.com/AXZ8POmCHoxXuBaRxX6-xlT5M-nJZmO1AeUNo0t4o7xxT2Da2oGy347sHpMM8shtUs7Xxh0=s48-c',
    ':face-turquoise-music-note:': 'https://yt3.ggpht.com/-K6oRITFKVU8V4FedrqXGkV_vTqUufVCQpBpyLK6w3chF4AS1kzT0JVfJxhtlfIAw5jrNco=s48-c',
    ':person-pink-swaying-hair:': 'https://yt3.ggpht.com/L8cwo8hEoVhB1k1TopQaeR7oPTn7Ypn5IOae5NACgQT0E9PNYkmuENzVqS7dk2bYRthNAkQ=s48-c',
    ':person-blue-speaking-microphone:': 'https://yt3.ggpht.com/FMaw3drKKGyc6dk3DvtHbkJ1Ki2uD0FLqSIiFDyuChc1lWcA9leahX3mCFMBIWviN2o8eyc=s48-c',
    ':rocket-red-countdown-liftoff:': 'https://yt3.ggpht.com/lQZFYAeWe5-SJ_fz6dCAFYz1MjBnEek8DvioGxhlj395UFTSSHqYAmfhJN2i0rz3fDD5DQ=s48-c',
    ':face-purple-rain-drops:': 'https://yt3.ggpht.com/woHW5Jl2RD0qxijnl_4vx4ZhP0Zp65D4Ve1DM_HrwJW-Kh6bQZoRjesGnEwjde8F4LynrQ=s48-c',
    ':face-pink-drinking-tea:': 'https://yt3.ggpht.com/WRLIgKpnClgYOZyAwnqP-Edrdxu6_N19qa8gsB9P_6snZJYIMu5YBJX8dlM81YG6H307KA=s48-c',
    ':person-purple-stage-event:': 'https://yt3.ggpht.com/YeVVscOyRcDJAhKo2bMwMz_B6127_7lojqafTZECTR9NSEunYO5zEi7R7RqxBD7LYLxfNnXe=s48-c',
    ':face-purple-open-box:': 'https://yt3.ggpht.com/7lJM2sLrozPtNLagPTcN0xlcStWpAuZEmO2f4Ej5kYgSp3woGdq3tWFrTH30S3mD2PyjlQ=s48-c',
    ':person-yellow-podium-blue:': 'https://yt3.ggpht.com/N28nFDm82F8kLPAa-jY_OySFsn3Ezs_2Bl5kdxC8Yxau5abkj_XZHYsS3uYKojs8qy8N-9w=s48-c',
    ':baseball-white-cap-out:': 'https://yt3.ggpht.com/8DaGaXfaBN0c-ZsZ-1WqPJ6H9TsJOlUUQQEoXvmdROphZE9vdRtN0867Gb2YZcm2x38E9Q=s48-c',
    ':whistle-red-blow:': 'https://yt3.ggpht.com/DBu1ZfPJTnX9S1RyKKdBY-X_CEmj7eF6Uzl71j5jVBz5y4k9JcKnoiFtImAbeu4u8M2X8tU=s48-c',
    ':person-turquoise-crowd-surf:': 'https://yt3.ggpht.com/Q0wFvHZ5h54xGSTo-JeGst6InRU3yR6NdBRoyowaqGY66LPzdcrV2t-wBN21kBIdb2TeNA=s48-c',
    ':finger-red-number-one:': 'https://yt3.ggpht.com/Hbk0wxBzPTBCDvD_y4qdcHL5_uu7SeOnaT2B7gl9GLB4u8Ecm9OaXCGSMMUBFeNGl5Q3fHJ2=s48-c',
    ':text-yellow-goal:': 'https://yt3.ggpht.com/tnHp8rHjXecGbGrWNcs7xss_aVReaYE6H-QWRCXYg_aaYszHXnbP_pVADnibUiimspLvgX0L=s48-c',
    ':medal-yellow-first-red:': 'https://yt3.ggpht.com/EEHiiIalCBKuWDPtNOjjvmEZ-KRkf5dlgmhe5rbLn8aZQl-pNz_paq5UjxNhCrI019TWOQ=s48-c',
    ':person-blue-wheelchair-race:': 'https://yt3.ggpht.com/ZepxPGk5TwzrKAP9LUkzmKmEkbaF5OttNyybwok6mJENw3p0lxDXkD1X2_rAwGcUM0L-D04=s48-c',
    ':card-red-penalty:': 'https://yt3.ggpht.com/uRDUMIeAHnNsaIaShtRkQ6hO0vycbNH_BQT7i3PWetFJb09q88RTjxwzToBy9Cez20D7hA=s48-c',
    ':stopwatch-blue-hand-timer:': 'https://yt3.ggpht.com/DCvefDAiskRfACgolTlvV1kMfiZVcG50UrmpnRrg3k0udFWG2Uo9zFMaJrJMSJYwcx6fMgk=s48-c',
    ':yt:': 'https://yt3.ggpht.com/IkpeJf1g9Lq0WNjvSa4XFq4LVNZ9IP5FKW8yywXb12djo1OGdJtziejNASITyq4L0itkMNw=s48-c',
    ':oops:': 'https://yt3.ggpht.com/PFoVIqIiFRS3aFf5-bt_tTC0WrDm_ylhF4BKKwgqAASNb7hVgx_adFP-XVhFiJLXdRK0EQ=s48-c',
    ':buffering:': 'https://yt3.ggpht.com/5gfMEfdqO9CiLwhN9Mq7VI6--T2QFp8AXNNy5Fo7btfY6fRKkThWq35SCZ6SPMVCjg-sUA=s48-c',
    ':stayhome:': 'https://yt3.ggpht.com/_1FGHypiub51kuTiNBX1a0H3NyFih3TnHX7bHU06j_ajTzT0OQfMLl9RI1SiQoxtgA2Grg=s48-c',
    ':dothefive:': 'https://yt3.ggpht.com/-nM0DOd49969h3GNcl705Ti1fIf1ZG_E3JxcOUVV-qPfCW6jY8xZ98caNLHkVSGRTSEb7Y9y=s48-c',
    ':elbowbump:': 'https://yt3.ggpht.com/2ou58X5XuhTrxjtIM2wew1f-HKRhN_T5SILQgHE-WD9dySzzJdGwL4R1gpKiJXcbtq6sjQ=s48-c',
    ':goodvibes:': 'https://yt3.ggpht.com/2CvFOwgKpL29mW_C51XvaWa7Eixtv-3tD1XvZa1_WemaDDL2AqevKbTZ1rdV0OWcnOZRag=s48-c',
    ':thanksdoc:': 'https://yt3.ggpht.com/bUnO_VwXW2hDf-Da8D64KKv6nBJDYUBuo13RrOg141g2da8pi9-KClJYlUDuqIwyPBfvOO8=s48-c',
    ':videocall:': 'https://yt3.ggpht.com/k5v_oxUzRWmTOXP0V6WJver6xdS1lyHMPcMTfxn23Md6rmixoR5RZUusFbZi1uZwjF__pv4=s48-c',
    ':virtualhug:': 'https://yt3.ggpht.com/U1TjOZlqtS58NGqQhE8VWDptPSrmJNkrbVRp_8jI4f84QqIGflq2Ibu7YmuOg5MmVYnpevc=s48-c',
    ':yougotthis:': 'https://yt3.ggpht.com/s3uOe4lUx3iPIt1h901SlMp_sKCTp3oOVj1JV8izBw_vDVLxFqk5dq-3NX-nK_gnUwVEXld3=s48-c',
    ':sanitizer:': 'https://yt3.ggpht.com/EJ_8vc4Gl-WxCWBurHwwWROAHrPzxgePodoNfkRY1U_I8L1O2zlqf7-wfUtTeyzq2qHNnocZ=s48-c',
    ':takeout:': 'https://yt3.ggpht.com/FizHI5IYMoNql9XeP7TV3E0ffOaNKTUSXbjtJe90e1OUODJfZbWU37VqBbTh-vpyFHlFIS0=s48-c',
    ':hydrate:': 'https://yt3.ggpht.com/tpgZgmhX8snKniye36mnrDVfTnlc44EK92EPeZ0m9M2EPizn1vKEGJzNYdp7KQy6iNZlYDc1=s48-c',
    ':chillwcat:': 'https://yt3.ggpht.com/y03dFcPc1B7CO20zgQYzhcRPka5Bhs6iSg57MaxJdhaLidFvvXBLf_i4_SHG7zJ_2VpBMNs=s48-c',
    ':chillwdog:': 'https://yt3.ggpht.com/Ir9mDxzUi0mbqyYdJ3N9Lq7bN5Xdt0Q7fEYFngN3GYAcJT_tccH1as1PKmInnpt2cbWOam4=s48-c',
    ':elbowcough:': 'https://yt3.ggpht.com/DTR9bZd1HOqpRJyz9TKiLb0cqe5Hb84Yi_79A6LWlN1tY-5kXqLDXRmtYVKE9rcqzEghmw=s48-c',
    ':learning:': 'https://yt3.ggpht.com/ZuBuz8GAQ6IEcQc7CoJL8IEBTYbXEvzhBeqy1AiytmhuAT0VHjpXEjd-A5GfR4zDin1L53Q=s48-c',
    ':washhands:': 'https://yt3.ggpht.com/qXUeUW0KpKBc9Z3AqUqr_0B7HbW1unAv4qmt7-LJGUK_gsFBIaHISWJNt4n3yvmAnQNZHE-u=s48-c',
    ':socialdist:': 'https://yt3.ggpht.com/igBNi55-TACUi1xQkqMAor-IEXmt8He56K7pDTG5XoTsbM-rVswNzUfC5iwnfrpunWihrg=s48-c',
    ':shelterin:': 'https://yt3.ggpht.com/gjC5x98J4BoVSEPfFJaoLtc4tSBGSEdIlfL2FV4iJG9uGNykDP9oJC_QxAuBTJy6dakPxVeC=s48-c',
};

// เวลาสูงสุด (มิลลิวินาที) ที่จะรวมข้อความของคนเดิมเข้าด้วยกัน (45 วินาที)
const GROUP_WINDOW_MS = 45000;

// เวลาที่ไม่มีข้อความใหม่เลย ก่อนซ่อนกล่องแชททั้งหมด (3 นาที)
const IDLE_CHAT_HIDE_MS = 180000;

// เก็บข้อมูลแต่ละกลุ่มข้อความเพื่อคุมเวลาเฟดหายพร้อมกันจากข้อความสุดท้ายของกลุ่ม
let groupSeq = 0;
const groupStates = new Map();

function parseHideDelayMs() {
    if (typeof window === 'undefined' || !window.getComputedStyle || !document.documentElement) {
        return Infinity;
    }
    const raw = window.getComputedStyle(document.documentElement).getPropertyValue('--message-hide-delay');
    const val = String(raw || '').trim().toLowerCase();
    if (!val || val === 'never' || val === 'none' || val === 'always' || val.includes('{')) {
        return Infinity;
    }
    const match = val.match(/^(\d+(?:\.\d+)?)(ms|s)?$/);
    if (!match) return Infinity;
    const num = parseFloat(match[1]);
    const unit = match[2] || 's';
    const ms = unit === 'ms' ? num : num * 1000;
    if (!Number.isFinite(ms) || ms <= 0 || ms >= 3600000) {
        return Infinity;
    }
    return ms;
}

function scheduleGroupHide(groupId) {
    const state = groupStates.get(groupId);
    if (!state || state.fading) return;

    clearTimeout(state.hideTimer);
    clearTimeout(state.expireTimer);

    const hideDelayMs = parseHideDelayMs();
    if (!Number.isFinite(hideDelayMs)) return;

    state.hideTimer = setTimeout(() => {
        state.fading = true;
        for (const member of state.members) {
            if (!member || !member.isConnected) continue;
            member.dataset.fadingOut = '1';
            member.classList.add('is-group-fading');
        }
        syncGroupHeaders();

        state.expireTimer = setTimeout(() => {
            for (const member of state.members) {
                if (!member) continue;
                member.classList.add('is-group-expired');
            }
            groupStates.delete(groupId);
            syncGroupHeaders();
        }, 550);
    }, hideDelayMs);
}

function assignItemToGroup(itemEl, prevGroupEl) {
    let groupId = prevGroupEl && prevGroupEl.dataset ? prevGroupEl.dataset.groupId : '';
    let state = groupId ? groupStates.get(groupId) : null;

    // ถ้าไม่มีกลุ่มเดิม หรือกลุ่มเดิมเริ่มเฟดหายแล้ว ให้สร้างกลุ่มใหม่ (ไม่ปนกับกลุ่มเก่า)
    if (!state || state.fading) {
        groupId = 'grp-' + (++groupSeq);
        state = { members: new Set(), hideTimer: null, expireTimer: null, fading: false };
        groupStates.set(groupId, state);
    }

    itemEl.dataset.groupId = groupId;
    state.members.add(itemEl);
    scheduleGroupHide(groupId);
}

// ตารางรวม Emote สำหรับค้นหาเร็ว (คีย์ถูกแปลงเป็น ':name:' ตัวพิมพ์เล็กทั้งหมด)
const emoteLookupMap = new Map();

function normalizeEmoteKey(rawKey) {
    const trimmed = String(rawKey || '').normalize('NFC').trim().toLowerCase();
    if (!trimmed) return '';
    const withLeading = trimmed.startsWith(':') ? trimmed : ':' + trimmed;
    return withLeading.endsWith(':') ? withLeading : withLeading + ':';
}

function registerEmoteEntries(dict, overwrite) {
    if (!dict || typeof dict !== 'object') return;
    for (const [key, url] of Object.entries(dict)) {
        const normKey = normalizeEmoteKey(key);
        if (normKey && url && (overwrite || !emoteLookupMap.has(normKey))) {
            emoteLookupMap.set(normKey, url);
        }
    }
}

// ลงทะเบียน Emote เริ่มต้นทันที (ให้ CHANNEL_EMOTES มีสิทธิ์ทับตัวซ้ำได้)
registerEmoteEntries(YOUTUBE_GLOBAL_EMOTES, true);
registerEmoteEntries(CHANNEL_EMOTES, true);

/**
 * พยายามโหลดรายการ Emoji/Shortcode ของ YouTube เพิ่มเติมตอนเปิด Widget (ถ้า CORS อนุญาต)
 */
async function loadYoutubeGlobalManifest() {
    try {
        const res = await fetch('https://www.gstatic.com/youtube/img/emojis/emojis-png-15.1.json');
        if (!res.ok) return;
        const list = await res.json();
        if (!Array.isArray(list)) return;

        for (const entry of list) {
            const shortcuts = Array.isArray(entry.shortcuts) ? entry.shortcuts : [];
            const thumbs = entry.image && Array.isArray(entry.image.thumbnails) ? entry.image.thumbnails : [];
            const bestThumb = thumbs[thumbs.length - 1];
            const url = bestThumb && bestThumb.url;
            if (!url) continue;

            for (const sc of shortcuts) {
                const normKey = normalizeEmoteKey(sc);
                if (normKey && !emoteLookupMap.has(normKey)) {
                    emoteLookupMap.set(normKey, url);
                }
            }
        }
    } catch (_) {
        // กรณีติด CORS หรือออฟไลน์ จะใช้ตาราง YOUTUBE_GLOBAL_EMOTES + CHANNEL_EMOTES แทนโดยไม่มี error
    }
}

/**
 * แปลงข้อความ :emote_name: ใน Text Node ให้เป็นโครงสร้าง .emote ของ Streamlabs
 */
function replaceYoutubeEmotes(messageEl) {
    if (!messageEl || emoteLookupMap.size === 0) return;

    const shortcodeRegex = /:([^\s:/]+):/g;
    const walker = document.createTreeWalker(messageEl, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];

    let currentNode = walker.nextNode();
    while (currentNode) {
        if (!currentNode.parentElement || !currentNode.parentElement.closest('.emote')) {
            textNodes.push(currentNode);
        }
        currentNode = walker.nextNode();
    }

    for (const textNode of textNodes) {
        const text = textNode.nodeValue || '';
        shortcodeRegex.lastIndex = 0;
        if (!shortcodeRegex.test(text)) continue;

        shortcodeRegex.lastIndex = 0;
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        let replacedAny = false;
        let match;

        while ((match = shortcodeRegex.exec(text)) !== null) {
            const fullCode = match[0];
            const url = emoteLookupMap.get(fullCode.normalize('NFC').toLowerCase());
            if (!url) {
                // เลื่อนไปตรวจหลัง : ตัวแรก เผื่อ : ปิดอันนี้เป็น : เปิดของ Emote ถัดไป
                shortcodeRegex.lastIndex = match.index + 1;
                continue;
            }

            replacedAny = true;
            if (match.index > lastIndex) {
                fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            }

            const span = document.createElement('span');
            span.className = 'emote';
            span.style.backgroundImage = "url('" + url + "')";

            const img = document.createElement('img');
            img.src = url;
            img.alt = fullCode;
            span.appendChild(img);

            fragment.appendChild(span);
            lastIndex = match.index + fullCode.length;
        }

        if (replacedAny) {
            if (lastIndex < text.length) {
                fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
            }
            textNode.parentNode.replaceChild(fragment, textNode);
        }
    }
}

function isItemHiddenOrFading(el) {
    if (!el) return true;
    if (
        el.classList.contains('deleted') ||
        el.classList.contains('is-deleting') ||
        el.classList.contains('is-deleted-collapsed') ||
        el.classList.contains('is-idle-expired') ||
        el.classList.contains('is-group-expired') ||
        el.classList.contains('is-group-fading') ||
        el.dataset.fadingOut === '1'
    ) {
        return true;
    }
    if (typeof window !== 'undefined' && window.getComputedStyle) {
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') {
            return true;
        }
        // นับ opacity === '0' ว่าหายแล้วเฉพาะหลังผ่านช่วงแอนิเมชัน fadeInRight (500ms แรก)
        const ageMs = Date.now() - Number(el.dataset.sentAt || 0);
        if (style.opacity === '0' && (!el.dataset.sentAt || ageMs > 500)) {
            return true;
        }
    }
    return false;
}

/**
 * สั่งเล่นอนิเมชั่นหดกล่องข้อความที่ถูกลบ แล้วเลื่อนข้อความด้านบนลงมา
 */
function collapseDeletedItem(el) {
    if (!el || el.dataset.deleteAnimating === '1' || el.classList.contains('is-deleted-collapsed')) {
        return;
    }
    el.dataset.deleteAnimating = '1';

    const logEl = document.getElementById('log');
    const isAlreadyHidden =
        el.classList.contains('is-group-expired') ||
        el.classList.contains('is-idle-expired') ||
        (typeof window !== 'undefined' && window.getComputedStyle && window.getComputedStyle(el).display === 'none');

    if (isAlreadyHidden || !el.offsetHeight) {
        el.classList.add('is-deleted-collapsed');
        return;
    }

    const startHeight = el.offsetHeight;
    const gapPx =
        logEl && typeof window !== 'undefined' && window.getComputedStyle
            ? (parseFloat(window.getComputedStyle(logEl).rowGap || window.getComputedStyle(logEl).gap) || 20)
            : 20;

    // ล็อกความสูงและ marginTop ตั้งต้นก่อนเริ่ม transition
    el.style.height = startHeight + 'px';
    el.style.marginTop = window.getComputedStyle(el).marginTop;
    el.style.boxSizing = 'border-box';
    void el.offsetHeight;

    el.classList.add('is-deleting');

    const applyTarget = () => {
        el.style.height = '0px';
        el.style.paddingTop = '0px';
        el.style.paddingBottom = '0px';
        el.style.borderTopWidth = '0px';
        el.style.borderBottomWidth = '0px';
        el.style.marginTop = (-gapPx) + 'px';
        el.style.opacity = '0';
        el.style.transform = 'scale(0.92)';
    };

    if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(applyTarget);
    } else {
        applyTarget();
    }

    setTimeout(() => {
        el.classList.add('is-deleted-collapsed');
        el.classList.remove('is-deleting');
        el.style.height = '';
        el.style.paddingTop = '';
        el.style.paddingBottom = '';
        el.style.borderTopWidth = '';
        el.style.borderBottomWidth = '';
        el.style.marginTop = '';
        el.style.opacity = '';
        el.style.transform = '';
    }, 340);
}

/**
 * หา Element ข้อความก่อนหน้าที่ยังแสดงผลอยู่
 */
function getPreviousVisibleItem(currentItem) {
    let prev = currentItem.previousElementSibling;
    while (prev) {
        if (!isItemHiddenOrFading(prev)) {
            return prev;
        }
        prev = prev.previousElementSibling;
    }
    return null;
}

/**
 * ตรวจสอบลำดับการรวมกลุ่ม: ถ้าข้อความหัวกลุ่มหายไป/เฟดออก ให้ดันข้อความถัดไปขึ้นมาแสดงชื่อทันที
 */
function syncGroupHeaders() {
    const logEl = document.getElementById('log');
    if (!logEl) return;

    let lastVisible = null;
    for (const item of logEl.children) {
        if (item.tagName !== 'DIV' || isItemHiddenOrFading(item)) continue;

        if (item.classList.contains('is-grouped')) {
            const currentFrom = (item.dataset.from || '').trim().toLowerCase();
            const prevFrom = lastVisible ? (lastVisible.dataset.from || '').trim().toLowerCase() : '';
            const currentSentAt = Number(item.dataset.sentAt || 0);
            const prevSentAt = lastVisible ? Number(lastVisible.dataset.sentAt || 0) : 0;
            const withinWindow =
                !currentSentAt || !prevSentAt || (currentSentAt - prevSentAt) <= GROUP_WINDOW_MS;

            if (!lastVisible || !currentFrom || prevFrom !== currentFrom || !withinWindow) {
                item.classList.remove('is-grouped');
                item.classList.add('is-promoted');
            }
        }

        lastVisible = item;
    }
}

let idleHideTimer = null;
let idleExpireTimer = null;

function resetChatIdleTimer() {
    const logEl = document.getElementById('log');
    if (!logEl) return;

    clearTimeout(idleHideTimer);
    clearTimeout(idleExpireTimer);
    logEl.classList.remove('is-chat-idle');

    idleHideTimer = setTimeout(() => {
        logEl.classList.add('is-chat-idle');
        // หลังเฟดจนหายสนิท ให้ซ่อนข้อความเก่าไว้ไม่ให้โผล่กลับมาพร้อมข้อความใหม่ในอนาคต
        idleExpireTimer = setTimeout(() => {
            if (!logEl.classList.contains('is-chat-idle')) return;
            for (const item of logEl.children) {
                if (item.tagName === 'DIV') {
                    item.classList.add('is-idle-expired');
                }
            }
        }, 650);
    }, IDLE_CHAT_HIDE_MS);
}

/**
 * ตรวจสอบว่าข้อความมีเฉพาะ Emote (ไม่มีตัวอักษรอื่นปน)
 */
function isEmoteOnlyMessage(messageEl) {
    if (!messageEl) return false;
    const emotes = messageEl.querySelectorAll('.emote');
    if (emotes.length === 0) return false;

    for (const node of messageEl.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
            if (node.textContent.trim().length > 0) return false;
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            const isAllowed =
                node.classList.contains('emote') ||
                node.classList.contains('colon') ||
                node.tagName === 'BR';
            if (!isAllowed && node.textContent.trim().length > 0) {
                return false;
            }
        }
    }
    return true;
}

/**
 * แปลงข้อมูล badges (ได้ทั้ง string, array, object) เป็นชุดคำตัวพิมพ์เล็ก
 */
function extractBadgeTokens(rawBadges) {
    const tokens = [];
    if (!rawBadges) return tokens;

    if (typeof rawBadges === 'string') {
        tokens.push(rawBadges.toLowerCase());
    } else if (Array.isArray(rawBadges)) {
        for (const item of rawBadges) {
            if (typeof item === 'string') {
                tokens.push(item.toLowerCase());
            } else if (item && typeof item === 'object') {
                if (item.type) tokens.push(String(item.type).toLowerCase());
                if (item.name) tokens.push(String(item.name).toLowerCase());
                if (item.id) tokens.push(String(item.id).toLowerCase());
            }
        }
    } else if (typeof rawBadges === 'object') {
        for (const [k, v] of Object.entries(rawBadges)) {
            if (v) tokens.push(k.toLowerCase());
        }
    }
    return tokens;
}

function isTruthyFlag(val) {
    return val === true || val === 1 || val === '1' || val === 'true';
}

/**
 * ตรวจจับยศของผู้ส่งจากข้อมูล Event ของ Streamlabs (รองรับทั้ง Twitch และ YouTube) และรูป Badge
 */
function detectRoleClass(detail, itemEl) {
    const eventObj = (detail && detail.event) || {};
    const eventData = eventObj.data || {};
    const tags = (detail && detail.tags) || eventData.tags || eventObj.tags || {};

    const badgeTokens = [
        ...extractBadgeTokens(tags.badges),
        ...extractBadgeTokens(detail && detail.badges),
        ...extractBadgeTokens(eventObj.badges),
        ...extractBadgeTokens(eventData.badges)
    ].join(' ');

    // ตรวจจาก src / alt / title / class ของรูป badge (ช่วยจับยศ YouTube ได้แม่นยำขึ้น)
    const badgeDomInfo = Array.from(itemEl.querySelectorAll('.badge'))
        .map((img) => [
            img.getAttribute('src') || '',
            img.getAttribute('alt') || '',
            img.getAttribute('title') || '',
            img.className || ''
        ].join(' ').toLowerCase())
        .join(' ');

    const combinedText = badgeTokens + ' ' + badgeDomInfo;

    // 1. เจ้าของช่อง (Twitch Broadcaster / YouTube Owner)
    if (
        isTruthyFlag(detail && detail.owner) ||
        isTruthyFlag(eventObj.owner) ||
        isTruthyFlag(eventData.owner) ||
        isTruthyFlag(tags.broadcaster) ||
        isTruthyFlag(tags.owner) ||
        combinedText.includes('broadcaster') ||
        combinedText.includes('owner') ||
        combinedText.includes('creator')
    ) {
        return 'role-broadcaster';
    }

    // 2. ผู้ดูแล (Twitch & YouTube Moderator)
    if (
        isTruthyFlag(detail && detail.moderator) ||
        isTruthyFlag(eventObj.moderator) ||
        isTruthyFlag(eventData.moderator) ||
        isTruthyFlag(tags.mod) ||
        isTruthyFlag(tags.moderator) ||
        /\bmod\b/.test(combinedText) ||
        combinedText.includes('moderator')
    ) {
        return 'role-mod';
    }

    // 3. VIP (Twitch VIP)
    if (
        isTruthyFlag(tags.vip) ||
        /\bvip\b/.test(combinedText)
    ) {
        return 'role-vip';
    }

    // 4. สมาชิก (Twitch Subscriber / YouTube Member & Sponsor)
    if (
        isTruthyFlag(detail && detail.subscriber) ||
        isTruthyFlag(eventObj.subscriber) ||
        isTruthyFlag(eventData.subscriber) ||
        isTruthyFlag(tags.subscriber) ||
        isTruthyFlag(tags.member) ||
        isTruthyFlag(tags.sponsor) ||
        combinedText.includes('subscriber') ||
        combinedText.includes('founder') ||
        combinedText.includes('member') ||
        combinedText.includes('sponsor') ||
        /\bsub\b/.test(combinedText)
    ) {
        return 'role-sub';
    }

    return '';
}

function isYoutubePlatform(detail, itemEl) {
    const eventObj = (detail && detail.event) || {};
    const eventData = eventObj.data || {};
    const serviceText = [
        detail && detail.service,
        detail && detail.platform,
        eventObj.service,
        eventObj.platform,
        eventData.service,
        eventData.platform
    ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

    if (serviceText.includes('youtube')) return true;

    const badgeSrcs = Array.from(itemEl.querySelectorAll('.badge'))
        .map((img) => (img.getAttribute('src') || '').toLowerCase())
        .join(' ');

    return badgeSrcs.includes('youtube') || badgeSrcs.includes('yt3.ggpht') || badgeSrcs.includes('gstatic');
}

/**
 * ประมวลผลตกแต่งกล่องข้อความหลังถูกเพิ่มเข้า #log
 */
function enhanceMessageItem(itemEl, detail) {
    if (!itemEl || itemEl.dataset.enhanced === '1') return;
    itemEl.dataset.enhanced = '1';

    const now = Date.now();
    itemEl.dataset.sentAt = String(now);
    resetChatIdleTimer();

    // 1. รวมข้อความของผู้ใช้คนเดิม (ซ่อนป้ายชื่อเมื่อพิมพ์ต่อกันในเวลาที่กำหนด และอิงเวลาหายทั้งกลุ่มจากข้อความล่าสุด)
    const currentFrom = (itemEl.dataset.from || '').trim().toLowerCase();
    const prevEl = getPreviousVisibleItem(itemEl);
    let groupedWithPrev = null;

    if (prevEl && currentFrom) {
        const prevFrom = (prevEl.dataset.from || '').trim().toLowerCase();
        const prevSentAt = Number(prevEl.dataset.sentAt || 0);
        const withinWindow = prevSentAt === 0 || (now - prevSentAt) <= GROUP_WINDOW_MS;
        const prevGroupState = prevEl.dataset.groupId ? groupStates.get(prevEl.dataset.groupId) : null;
        const prevGroupActive = !prevGroupState || !prevGroupState.fading;

        if (prevFrom === currentFrom && withinWindow && prevGroupActive) {
            itemEl.classList.add('is-grouped');
            groupedWithPrev = prevEl;
        }
    }

    assignItemToGroup(itemEl, groupedWithPrev);

    // 2. แปลง :emote_name: ของ YouTube ให้เป็นรูปก่อน แล้วค่อยเช็กขยาย Jumbo Emote
    const messageEl = itemEl.querySelector('.message');
    replaceYoutubeEmotes(messageEl);

    if (isEmoteOnlyMessage(messageEl)) {
        itemEl.classList.add('emote-only');
        messageEl.querySelectorAll('.emote').forEach((emoteEl) => {
            emoteEl.classList.add('jumbo-emote');
        });
    }

    // 3. ไฮไลต์พิเศษตามยศ
    const roleClass = detectRoleClass(detail, itemEl);
    if (roleClass) {
        itemEl.classList.add(roleClass);
        if (roleClass === 'role-mod' && isYoutubePlatform(detail, itemEl)) {
            itemEl.classList.add('role-yt-mod');
        }
    }
}

// เก็บข้อมูล event ชั่วคราวเผื่อ Streamlabs เพิ่ม DOM เข้า #log ช้ากว่าจังหวะ onEventReceived
const pendingEventById = new Map();
let lastEventDetail = null;

function resolveMessageId(detail) {
    const eventObj = (detail && detail.event) || {};
    const eventData = eventObj.data || {};
    return (
        (detail && (detail.messageId || detail.msgId)) ||
        eventObj.messageId ||
        eventObj.msgId ||
        eventData.messageId ||
        eventData.msgId ||
        ''
    );
}

function findUnenhancedTarget(messageId) {
    if (messageId) {
        const matched = document.querySelector('#log > div[data-id="' + messageId + '"]');
        if (matched && matched.dataset.enhanced !== '1') return matched;
    }
    const unenhanced = document.querySelectorAll('#log > div:not([data-enhanced="1"])');
    return unenhanced.length > 0 ? unenhanced[unenhanced.length - 1] : null;
}

function startLogObserver() {
    const logEl = document.getElementById('log');
    if (!logEl || logEl.dataset.observerAttached === '1') return;
    logEl.dataset.observerAttached = '1';

    const handleFadeEvent = (ev) => {
        if (!ev || ev.animationName !== 'fadeOut') return;
        const item = ev.target && ev.target.closest ? ev.target.closest('#log > div') : null;
        if (!item) return;
        item.dataset.fadingOut = '1';
        syncGroupHeaders();
    };

    logEl.addEventListener('animationstart', handleFadeEvent);
    logEl.addEventListener('animationend', handleFadeEvent);

    if (typeof MutationObserver === 'undefined') return;

    const observer = new MutationObserver((mutations) => {
        let shouldSyncHeaders = false;

        for (const mutation of mutations) {
            if (mutation.type === 'attributes') {
                const targetEl = mutation.target;
                if (targetEl && targetEl.parentElement === logEl) {
                    if (targetEl.classList.contains('deleted')) {
                        collapseDeletedItem(targetEl);
                        shouldSyncHeaders = true;
                    } else if (
                        targetEl.classList.contains('is-idle-expired') ||
                        targetEl.classList.contains('is-group-expired')
                    ) {
                        shouldSyncHeaders = true;
                    }
                }
                continue;
            }

            if (mutation.removedNodes && mutation.removedNodes.length > 0) {
                shouldSyncHeaders = true;
            }

            for (const node of mutation.addedNodes) {
                if (!node || node.nodeType !== 1 || node.tagName !== 'DIV') continue;
                if (node.dataset.enhanced === '1') continue;

                const msgId = node.dataset.id || '';
                const detail = (msgId && pendingEventById.get(msgId)) || lastEventDetail || {};
                if (msgId) pendingEventById.delete(msgId);
                enhanceMessageItem(node, detail);
            }
        }

        if (shouldSyncHeaders) {
            syncGroupHeaders();
        }
    });

    observer.observe(logEl, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
    });
}

document.addEventListener('onLoad', function (_obj) {
    loadYoutubeGlobalManifest();
    startLogObserver();
});

document.addEventListener('onEventReceived', function (obj) {
    startLogObserver();
    const detail = (obj && obj.detail) || {};
    const listener = String(detail.listener || '').toLowerCase();
    const eventObj = detail.event || {};
    const eventData = eventObj.data || {};

    // รองรับกรณี Streamlabs ส่ง Event ลบข้อความหรือ Timeout มาทาง onEventReceived
    if (listener === 'delete-message') {
        const targetId = resolveMessageId(detail);
        if (targetId) {
            const el = document.querySelector('#log > div[data-id="' + targetId + '"]');
            if (el) {
                el.classList.add('deleted');
                collapseDeletedItem(el);
                syncGroupHeaders();
            }
        }
        return;
    }

    if (listener === 'delete-messages') {
        const targetUser = String(eventObj.userId || eventData.userId || '').trim().toLowerCase();
        const targetNick = String(eventObj.nick || eventObj.from || eventData.nick || eventData.displayName || '').trim().toLowerCase();
        const logEl = document.getElementById('log');
        if (logEl) {
            for (const item of logEl.children) {
                if (item.tagName !== 'DIV') continue;
                const itemFrom = (item.dataset.from || '').trim().toLowerCase();
                const itemUserId = (item.dataset.userId || '').trim().toLowerCase();
                if ((targetNick && itemFrom === targetNick) || (targetUser && itemUserId === targetUser)) {
                    item.classList.add('deleted');
                    collapseDeletedItem(item);
                }
            }
            syncGroupHeaders();
        }
        return;
    }

    const messageId = resolveMessageId(detail);
    lastEventDetail = detail;

    if (messageId) {
        pendingEventById.set(String(messageId), detail);
        if (pendingEventById.size > 50) {
            const firstKey = pendingEventById.keys().next().value;
            pendingEventById.delete(firstKey);
        }
    }

    const tryEnhance = () => {
        const target = findUnenhancedTarget(messageId);
        if (target) {
            if (messageId) pendingEventById.delete(String(messageId));
            enhanceMessageItem(target, detail);
            return true;
        }
        return false;
    };

    if (!tryEnhance()) {
        requestAnimationFrame(() => {
            if (!tryEnhance()) {
                setTimeout(tryEnhance, 50);
            }
        });
    }
});
