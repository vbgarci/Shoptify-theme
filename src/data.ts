import { Product, Creator, Review, Order, Feedback } from './types';

export const INITIAL_CREATORS: Creator[] = [
  {
    id: 'amara-habib',
    name: 'Amara Habib',
    role: 'Master Textile Artist',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA06Q1m0K17DbsW2gnz1E0boTKAV-1vJoKNnEf4oGrja-vkl6V48ykzUg67APgoy__IUrXqrfGR0XvSQt6nvXM6gVtr4w640bpMMpIrtmBdBHHUrGLA9OgB5C_xsiGDYvj5U1h6t09kX5M8fyPxQfvzOrbHxSgOaPYF7TRVt9tSnzSS4XCqOgI8dAJhTBOY4S6mGzTJhwMHAW3gpIpk7dVWghFKp7JuIT93fnlExdzdfv-wCKUDcKzSKbWQrkLZH5CpkiEQvnndlEk',
    bio: 'Amara Habib is a world-renowned textile artist who advocates for slow creation and mindful production. Based in her warm, sun-drenched studio, she creates textures that speak to natural history.',
    quote: '"I believe everyone has a story to tell through the threads they weave."',
    followersCount: '12.4k',
    coursesCount: 45,
    itemsPreviewUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbI9w863SaafvY1X3VEiCJtbHUVttPtN5Xy9zi7cyTLL-IgUgwtwJTipqd6pPDsjnFciYv912wOqRhdQFtWUwslgrL7tfFtRjkTiYMB6FEawC6YGadLch7P7S_vofHKjm8KUCqKqhO4cNfVqGe9e9DOVquQNe1bQSjnfluOK7D2iJQge_f7Gd3WJUMIr1FLnLTFQiB80Ao45JkpIJGydx-C7Z2W_2MITCPggDvfYbQy8Q7wjeTlMlDMXLErHCIZt3rosIjzs5pHiA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuChzSOrhMWdPlazYiOZx9eGngXgwJRyLS4M_nmiAsuxqFeSfdg8s9MdQy1cH6XOIeS7SKJMjj37ZRcLpGx_Ys0G0F5sGL-Gp_SSxV0pFPluwaCw9N8TGHwYuK5f__OfFMpRZOg_tS96psJFN3Hd78_XM3nUy8Njq6V8PbtvapsB0_M08UVU9LQghNFP_MFQYeQ6knaL9x5SbBWG_V8QOIheKHL8j2YkIyGX7dUgvL-WxBODTVK367SvRxHjwotGEXdBiJMISGM7R8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHELcMTJK0lKirJ3yGOVUSvYC3QCEAExRA6NsglYxLmoZAIXC_w5Lylq-XgU9ehHxBnAnoDzZMisAhMCxH9qlgj90uwlWl9eaxKrRCQ1g_gcPdKKQsvtR6Zvg6rdmc8CsvM7a4anglJ0uOpFr5lvOzwokCVKdhjQcUtmvVJckmnp_jIBAjLZCrQQdDmGsW_Q_eNOuT_QeKiy5sGGL-P6lQyEkNvluTlcDJm_KfyxAFt8024BLPoYZzpvGdTz_QgdixTvznQ5AY6bQ'
    ]
  },
  {
    id: 'elena-rodriguez',
    name: 'Elena Rodriguez',
    role: 'Abstract Painter',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsg82fqkj46JL1M-56m7y7-rvbNHK14iulZ_2ugKq3W4rX-ojGkY-QVpKdAAPwXhy3w0xbYUwlujpVClLWDVVmcuY3oMQPQqAXUi55qQ3ZMcrATuSGTwvk4zytq2IoD7nwdjIpo4uIZ7Sy7RrwG8WTO-7hnjlQRJuNZg0yz2i2KhscISC3-0NeUZIPwCXDr_L3X3ewZs1GTmqtqYpLcSx-HiSxU3QV8S9_L1kUmgJO3WzfH84ngKb5EiHon5J3x0UpyJlaae3kn9w',
    bio: 'Elena Rodriguez translates landscape and raw weather patterns into fluid, multi-layered abstract digital works.',
    quote: '"I capture the fluid movements of nature using custom-built digital charcoal brushes."',
    followersCount: '18.2k',
    coursesCount: 14,
    itemsPreviewUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDmm3EPhSf1QXI3spaSyWI-i5VrUDvbpBVV8NG_EO8l4on2KB2dapju0MuOVwYOqOkqkHGfHKSCCWNPtFuV-5Vsk61V7opD3qyHr7d2yCkbZYqfkZULauop-eGJEu1EmJc4Mpe-GFUdWvoUqeYfgBXfPMmHJh_AXeztdbGEeTKywhp6VEb8ugqVJ_HxP1yIBL6tL9sD3g-jFMQa0cHXwalqCqr5ieLWf_Pw4gaG2WJF3zv84Xsgr4VCpuLi9W9zB8lggpa9Bd42SsU',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBvuw531ryP-aNtTvRZ37TIxyWgqXMp3XWht9q7Z_oK55E2j_INvoF1BKFP1yFlxQwOOdYqY4nom8qnqfMWEKix4iE0r4XrgxIGHlkAWv2eC8EM8SBiiymS_QqgC1QIlfQhqJonXhtohFqIPyFEA8PkH-HeQu3KVpW8ruWPXd1oVNtmRqSAEf9Ujr6q5YMUvZv9d_PWc7w92a4RAk0w_dkM0bxhRYiAR3svZtwplSrq1lMumMTf-v_I-PMZi3gaFxZZX0wkZu9880c',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAcE_h9P0g_8-s-YrpGD4DevLCosvMdmrGGq0MpVqSMoVmC9r9TtbNl-zJjZY4TpBjSYb4JqVmn-PyF7Xq5XB7IspCWiMCBPIK0VmAhnpcXjZbM7G2Wn_TNwO-3fS-kQH1sw-meBLPh00Ouc_RKWMKQjdvR8IZHSiiN8UOgtp-dhML4duBq4gVfIiB2bESR6yxNrOfrDtCt6wPd5MRQaAyXjdegl0VkasxuCV-hvz6gIp5lFhkTegYaegVk0NorO6m4mIv6xMUpPYA'
    ]
  },
  {
    id: 'julian-thorne',
    name: 'Julian Thorne',
    role: 'Sound Architect',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkXOQcGngTLbU8s9dsSxfs_M1pztK2q9VJwOED8SUHduqH_nZtcB2_dreUUMo0TrM_slibuN5Krco9XmTDY-wTn9LcYAkBJSuWhKT0-fI3_R7sBTpO59J_F2ale92d-_qbtoVUKGY2DiMN-eLb2G2ol9addi1PtzTxaeNcx9TKLY9rT6Cl_sbVvfSQjJkPUxPw3MXvFBR4VmrN7jUuiEcnvmuXutDnq961FAbaGdU9KXMGgImts77HYMp7gtLvtctlkcQ83UP2GVc',
    bio: 'Julian creates organic synth patches, lo-fi beats, and physical resonance files for focus and artistic play.',
    quote: '"Creating immersive ambient environments for mindful digital experiences."',
    followersCount: '9.8k',
    coursesCount: 8,
    itemsPreviewUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0LXNpBEPD-taCWH2gTj5NPwkIQVFeQy059_duYhaAlyPy46WXaii-oyHDsXWNv7cBh9iY99TSialLzU4qwTBAFWsiSDtoy4IP8rENfYXAP7_6eL3WpuC0Ub7-ogp6WM0J0z1U77gEFgWTBmXjq6xK28L_1bh1ObAtaW_bMg4VsF8V--OBWcup5fmMOrJq3S2ZZlvM9FlZrcjRRuhdiOqOJH28fF9qMgyYEvICC-RAZg9HPhMsv_Mi5bGv9utDlU4d7Y9Be_unTPI',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB8sL875447ohKBpOnkHT0yEKSZ7BOz4jI27ebYEnLqEoM7W58zTWYOjhilq42dOihgt2kw8fkVBPsPIQZZtEtk64ti68NKQcbE5F2oG47XbB_BFQcu8Azyzr4pZYq2o2jK-W4BtuLrWtlhiicY-t5JRilUR68zF5Oldhok2S9U9KoBC-pO48RHLWJ2snR3AIPyMqa_0x2I_Vg8igztFTB_HApA4X4fGu41MnrfPIEWVFvVILX6tNs2c_by_IxQMdwECyCdcB8kCsQ'
    ]
  },
  {
    id: 'maya-chen',
    name: 'Maya Chen',
    role: 'Template Curator',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJEquNSIJmTbJzbakZOVX9a9IZs3lSJ9UQgw4PkV7QOxMt6_RUQMmQmq4r-A_4Yb496daa5XBZgR9j96oJl4X86K9PSfs6iinDb9q14g_cbmcxqreLjazch4iqqT2qiceXKJ_DZAtKLi5Gs8HnXRo33LN871Vz_M9RSy-Xvrfr_Mned-GzvOkP9TtXCVBRVv5soTTdD0h9g4e-iRAsPkMOMeLzqUXpSkvcks5a-g7wOKG2ltlkVuFdQ1Mf0M0-CprrfhgsBU56Z40',
    bio: 'Maya designs business templates, invoice planners, and social kits that are beautifully minimalist.',
    quote: '"Designing systems that help small makers manage their craft beautifully."',
    followersCount: '15.1k',
    coursesCount: 25,
    itemsPreviewUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyOIFPWxoRFSbpAsIdx7ycM67JGzqk28Nhzura8DtIW55TTlKfHYX_jyBKkqaXWTJ_JTj5-JdDZm_NIcWge9UXl8NUoz9IgfeUxBHrsj6HbUjN1AqMiW1Bh3I_rERNeDAg-cBgQMOECqGUKASjj4kG6S_mY6bDm6VOeu23y8Uphidg79yrgArX4eAOEufRT_mg1uMi0lfV6LtkO1I9YypQAjhLtqw5vUCFaGc13FWCs4Gq2LaFNLvRYU-ESVVPLzki4RLGLpTSc5I',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdIKJqFsnerOLi-fwbUQg2mbCZYCgyqoqQMxz8XLruV62LCpz5nT_j4URI6reJi-m6H_OiJZCOgq6p7ceoRJuJyLskypCKqUQHcQrDQnR7jL5vluS1VEIYieRF9opq86dRCjoO8SmebxP2rASTzcYqNKuGd9hVzkO9Dsp3Xvo_VDWy9HZc3iGff-Liw1xiYTXQw9mY2sKnnTsOwwGRRK6di-IC4cFawnUeAWRsKnsK1UmMNnFdcr0w80wN8idbTmbk0XRW0ubxRJs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmZ1Eb6yVo1ED4a1lnn7AkLwOuRj7whSRO-FjpXgKAhVocM7fJ8WSxmD0sl2xSE_nQeOvgXDAqn0e5wlqVZLz4xAiJHPcW2I8DMiloLaslxU9LCq83-e4XAzFqwzhBkbnH5Xvg10LkCs3la0g42MYkAz5YLYDHAAXc_iPGfy5YIJbU1zgF-PSjSU33iL_e4QHXUCMEv0G6IXC3T4wLyt5XgzhdV6QQK0LGHBmyTbHdHTnrDm6tXwiuOoTe6hSIPkESCfBQaXjtOIk'
    ]
  },
  {
    id: 'silas-vane',
    name: 'Silas Vane',
    role: 'Texture Artist',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArgHycPc-6eL59n8tjNKzymN-gj1kHf-Wwd4Lyho5wNaBVR7FioI6FkALnawbwG8x8WNmVrm9aXrxrttjEXprf0pXv5oaBrUDs7xKhKTvZJRWpaLzUwioSqxLFJvsdBlwNV12y8PwFnWHMBvM2YMZUG6WgORtPGPSc6AOh2BmSoI1_KNLao_dDMCSlOgIErSR5Ibl04rfDatD_B5nbrm4Os4GJlAMoYcFj3kbZCTMU534tKzG9O-QBgJLZIyV0IABxxiHClk5Ahn0',
    bio: 'Silas catalogs earth textures in extreme detail, compiling 8K raw linen, stone, and slate maps.',
    quote: '"Building a library of ultra-high resolution digital textures from raw earth materials."',
    followersCount: '7.4k',
    coursesCount: 32,
    itemsPreviewUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCEgYMd0yR4mCSu8yAQoEP_s317Vv6cKmdWRxj68IkLYCy3xJ1WlKAKRJaXRPa307N7C0IrjOVi8fUDn9FbCT2EEEKYfL0fvzJOQjZmrglk8kgTEfWaCepSVtZPeJJwwopsjiSrT93p0iLLrxYY2-tk-8AgRkLM3KU2B0ottrgo9e-9HHwa35w7aaW9LAoJ3zBvFUjIhmGEMfWW5q9IXMWMVYdKyhQG0AfraYRVdUMj1fROvljQ58Xlyt6zeGYTMk47RdB1OdC8fpM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzemSL0VAUVX28AFxeVoGE6gbUFPtnT6-5EeVvWtfFlv7AI2hsLLw9eAr3iJhWjS6VcsinShY4WP7H06WwtjQvRzS7U7O1c_RNaUO8d9rSFl5o0XC82jcF_bmXYMx44ShxoenlMhWscY881gbRjgUNot0wQO8cDhCDuCdT5JqIImcJs_7FLHshPeyzb6pZR6P8LjR-inTmlSlmOzTp8vQMglE3tPOMf8OEpPtT7s8AgJskdkLuSYkNICNNIDuPZAnCTWhTNvww-QY'
    ]
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'organic-weaving',
    title: 'The Art of Organic Weaving',
    category: 'video',
    categoryLabel: 'Video Series',
    tagLabel: 'Hand-crafted',
    price: 49.00,
    rating: 4.8,
    reviewsCount: 124,
    creatorName: 'Amara Habib',
    creatorId: 'amara-habib',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBspBVCeNOZvTh4g6NvaSnZLkWR71wR7_9u9Zzh9QI_Hs3RUt_fdjdYgz6zRXdvm3elIla7ZiBP0mr6HPjwvV5TrYAex2RmYapUPbhILvtrGP3jrSoZZc9yIfbFzkNeRjq6sBKWXOAn7IGAQqnurRFkU--B4vDkTS1GcQFxS0RlDz3V2M2XEl_zIC-pcpGTxKWF8-cecVqIOYoK0JWYWsZR6nt-a_6IpFtz7U7U4YHJUz-w4JSl9AWEW1Zo-5d-KNZ37A51CcrjNXI',
    description: 'Journey into the heart of traditional craftsmanship. In this exclusive on-demand masterclass, learn the meditative secrets of organic weaving using sustainable fibers and ancient techniques refined for the modern age.',
    duration: '2.5 Hours',
    isFeatured: true,
    chapters: [
      'Sourcing and preparing natural plant fibers.',
      'Understanding the physics of vertical and horizontal looms.',
      'Advanced knotting techniques for structural integrity.',
      'Developing your unique visual language through texture.'
    ],
    longDescription: 'This masterclass is designed for both beginners and experienced artisans who wish to reconnect with the physical world through textile arts. We explore the philosophy of "unrushed creation," focusing on the sensory experience of the materials as much as the final result.\n\nOver 12 detailed chapters, we will cover all facets of raw fiber manipulation, frame warping, and tactile composition.',
    activeSales: 842,
    lessonsCount: 12
  },
  {
    id: 'clay-masterclass',
    title: 'The Art of Earth: Clay Masterclass',
    category: 'video',
    categoryLabel: 'Video Series',
    tagLabel: 'Hand-crafted',
    price: 45.00,
    rating: 4.9,
    reviewsCount: 96,
    creatorName: 'Elena Solis',
    creatorId: 'elena-rodriguez',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQWTG2C19MXvJjXD6VUKSY6P22MwK12wA7Fup8n6lqKtThhseUoc3mXN8jt4XWv5gDWaduTk_oKRDq1iy9Zetj7vfLcjdsmO8icMS7kAxefot9XQD3JkPqyJRwMpRxTLPZhW0vwas03tkeoX19U8dklzX6Dt8bLclpQJMhhKqhhWTVzHIBmzKixxVLMSuyvi_JojQLy-SQ_gPEQIM9NlIucoYdnUIeiqwqxdb6CbccMl7Q0OTiecFh0CbJEav8wCyqUDkuPjxNOC0',
    description: 'A cinematic, high-resolution close-up of shaping clay on a spinning wheel. Dive deep into clay selection, centring techniques, and glazing.',
    duration: '3 Hours',
    activeSales: 540,
    lessonsCount: 15
  },
  {
    id: 'natural-dyeing',
    title: 'Natural Dyeing & Indigo Soul',
    category: 'digital',
    categoryLabel: 'PDF Guide',
    tagLabel: 'Sustainable',
    price: 29.00,
    rating: 4.8,
    reviewsCount: 88,
    creatorName: 'Marc Levigne',
    creatorId: 'amara-habib',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_62qtQMMzv1d0n7ObKMhNdOEURjo55595ahkf_atV01cIbfpqT1nOU8CYX4oGSXIDA12pGez_fmDXLRKKP7EAe9TGfY5EZnO0VpZiJjh64mkfzaJsDr1qEnBxU0yxElJgYMpFUt1CxRU4MdunmL_SLOHnJd0L9bU6JU8lEYpYZf5BksqrRZgFF0IMVR3zX3u_Zd9lZDhRbaysnscD_jqXR_wZ4e4xG-OKPyivj4BKLN5PTxpagYl3V72l91pjis3fXyMY99UQoD0',
    description: 'A flat lay guide on organic cotton fabrics and natural indigo vats. Learn the chemistry of chemical-free color extraction.',
    duration: '50 Page PDF',
    activeSales: 312,
    lessonsCount: 1
  },
  {
    id: 'carpentry-101',
    title: 'Wooden Whisper: Carpentry 101',
    category: 'live',
    categoryLabel: 'Live Course',
    tagLabel: 'Pro',
    price: 120.00,
    rating: 5.0,
    reviewsCount: 42,
    creatorName: 'Tomas Kovic',
    creatorId: 'silas-vane',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWPWU-cqQDNx9axHxZ3siiYJtU5O5fDEZua8IN3sYj-hr6C4fFJpVpD1rwhRXd_d6SBlfdZbwGNVGVXEPth-lmqhMwVqUKhlAiYzunbzr8KWmdfftQyzlk6-t89Nd6OsShSL3ztqf73IAASmefphjlQmpz4xRhZzGaYSTZtk8sAqtagTOfHYFEbmXaT_SxQ4jt-AWZ8cz7Gh9Zh_ti5Qt29i0lZJZNYGpuOOrdQ6P7pDqSsC5yW-RPtCnhntciB8L0SdCnuj8dm2A',
    description: 'Intimate woodwork carving classes. Discover walnut joinery and physical wood sculpting from an industry veteran.',
    duration: '4 Session Live',
    activeSales: 89,
    lessonsCount: 4
  },
  {
    id: 'botanical-illustration',
    title: 'Botanical Illustration Assets',
    category: 'asset',
    categoryLabel: 'Digital Assets',
    tagLabel: 'Design',
    price: 15.00,
    rating: 4.7,
    reviewsCount: 204,
    creatorName: 'Sarah Jenkins',
    creatorId: 'maya-chen',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjJSyVhQ3WEwRNoX7bbc1B188EM79KWe-6ZqxvkYAhwjB-qTxVLaZj3ELy5AIDdDdI1fa1plXvFOKQnlvz2FeHpWFeo0OIJ5ZhAIS9J3I36Q1ltcsl3chC3XZiCgiNcvBkOWJoN8epP6bYzGmIMaSdhKFFYmoG7vtdDWjrY5JNGy4muslbVmb-FdUP2GNb8MGK23vCT3Hmjga5B_vTVznsiFgviGYWW2YZbjCdSmdPm8d-7ijypKYf5f_ZN0XubGpM3mO5_VpUktg',
    description: 'Sketches, organic florals, and vectorized patterns with an earth-bound neutral terracotta and forest green color scheme.',
    duration: '150 High-res PNGs',
    activeSales: 1205,
    lessonsCount: 45
  },
  {
    id: 'sourdough-secrets',
    title: 'Sourdough Secrets: Master Baker',
    category: 'video',
    categoryLabel: 'Cooking Series',
    tagLabel: 'Food',
    price: 35.00,
    rating: 4.9,
    reviewsCount: 165,
    creatorName: 'Chef Andre',
    creatorId: 'amara-habib',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnAT1Jjo75AtvpsH5b-cdlTzDZH1qTT7Gads4Od9lFaQzxbWBOwgRiWkf1qL_szSsWdmXa2CvpfkgWTrDIwmwPm6HzmQJjnvLIMGOWtpLSw-rwPz-7IcvSsxbKrEEmx6x42QdoQ3Swnx8hJZBalrc3hAj0BAOi54klmHdmi3DnUXPRYqUIugrE4kxg4YMgKxF_FXPXhRrQXIcXQycTFJcUQ-GUx1M1Wqw0dYyYIxySQ5xRp0Mc4Ao0vVJT5gd_ncVnJvxJ4gmmA1Y',
    description: 'Master baking with natural wild yeasts, proper gluten structures, scoring, and baking in high heat.',
    duration: '4 Hours',
    activeSales: 432,
    lessonsCount: 18
  },
  {
    id: 'silver-weaving',
    title: 'Intricate Silver Weaving Workshop',
    category: 'video',
    categoryLabel: 'Video Tutorials',
    tagLabel: 'Jewelry',
    price: 85.00,
    rating: 5.0,
    reviewsCount: 37,
    creatorName: 'Mia Thorne',
    creatorId: 'silas-vane',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFfSzb49HZ3LZnE48ZKAH9Sdnky9v1rVndvgcXhBgeivpVFv8ScfuHffxVkhwbh6Rypk3UfQMPPraxmAp_nkGZthe5de8FxNfdil7cCMrccEyK5ddMn1Js-_k5qUAmO7v-Q4PyAZyXsBX1S-4TnjjjOKI6TNLd674FV_q6bA3EqX6L8CPNB_e29nk9a_PBiJSRqNPUSKMEP12SxvzxcFaul6nJzMh-LhBU23zPlGONFrfwu-eR-V2DygPcQCxl7TUxssBcSuT0KN8',
    description: 'A delicate workshop detailing how to twist, warp, and loom high-purity silver wire into jewelry.',
    duration: '2.8 Hours',
    activeSales: 110,
    lessonsCount: 8
  },
  {
    id: 'golden-presets',
    title: 'Golden Hour Presets',
    category: 'asset',
    categoryLabel: 'Featured Pack',
    tagLabel: 'Photography',
    price: 18.00,
    rating: 4.9,
    reviewsCount: 120,
    creatorName: 'Aris Fine Art',
    creatorId: 'elena-rodriguez',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBANOnTHOTvejW-HC4Hu-LZQl_tzM37TtyvHZoZ6x4u2rKIbZH-mCZZOWltJ1ca0ltqx2usHeQBNKSOrjEZI2IeGwDX0yP1HQD0YVFks9HMCpIWG8MhtXN_F__K0RbW59BizD6D6Rok88MSQ0AkIA-GDqn71xupQSpRQyxjUginkb3YTgPMR6MlI6EgOVlVG9nU7RFqOfkTeLCAGYkdzgrpA0PPJNciJhWGFnH6CKu_pmmwuQwhHIWaiEY_KckOykaO6xAwxLe8hP8',
    description: 'Warm Lightroom Presets for moody, earth-focused editorial visual works.',
    duration: '12 Presets',
    activeSales: 340,
    lessonsCount: 12
  },
  {
    id: 'nordic-soundscape',
    title: 'Nordic Soundscape Pack',
    category: 'asset',
    categoryLabel: 'Sound Library',
    tagLabel: 'Audio',
    price: 32.00,
    rating: 5.0,
    reviewsCount: 45,
    creatorName: 'Echo Lab',
    creatorId: 'julian-thorne',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW-jQ4bEhZbdvI8pKEpKrfBA5DzOOyM9dpHiq6JkK8Gclk1qGzh9VPN51ySFgUt5sqUCjWIdnbz-VrPBAP4k5fbJHvEVUFT8ifc65IgOtKvYovsTq92AebUR7jWyp69pQUl9NGSrARsuV9qa4ENKAJV4sQQEXuGvqBFVdnPJek_lhGezSdouuUTNawcP_LwML8iACDTc-Kji_6XDRKZN9xqe7JPOUp86wUy5P1QixSUnevM3LBYTZ5ygjTJ3JsN-965steUVeA7xo',
    description: 'A professional set of physical acoustic impulses and organic wind soundscapes.',
    duration: '40 Audio Files',
    activeSales: 215,
    lessonsCount: 40
  },
  {
    id: 'curator-web',
    title: 'Curator Web Template',
    category: 'digital',
    categoryLabel: 'Website Kit',
    tagLabel: 'Web Design',
    price: 45.00,
    rating: 4.8,
    reviewsCount: 89,
    creatorName: 'Design Soul',
    creatorId: 'maya-chen',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGwpydRQGaCOciwH7gyoFDsIr0ejgxMjszd-25pXXeOignkrITK6l55S8A5-uaRhi2BR4SD6KUAOXDnUmyIjUOftNkGpV-GXECnkJ0dk5A9IU7RRRaV0ZbneRH7a7InY1rNF3-VcEYNk_DNSOiZGLsRnxK16vtHX4PHsYiTD5_C1Xr2iL6IvuL-J_xovDsqpEBgzkf6xeKrLYxNqaKDYyx6wlmg9tgI-p1vZIveBS_nenhnwxNnth4NU9XC_-nNi6ZvHP8Vxy9tDg',
    description: 'An elegant minimalist web template display. Tailored specifically for modern creators.',
    duration: 'React & HTML Kit',
    activeSales: 104,
    lessonsCount: 1
  },
  {
    id: 'whimsical-icons',
    title: 'Whimsical Icon Set',
    category: 'asset',
    categoryLabel: 'Icon Library',
    tagLabel: 'Graphics',
    price: 12.00,
    rating: 4.9,
    reviewsCount: 210,
    creatorName: 'Creative Bloom',
    creatorId: 'maya-chen',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLX92jamLRDxpFoanS_rF19oJDzcZzM2DauMLiuJ2WjV4-kxjw5NQ61hqws6-TLvJ0sgZm_6EXXn3Vnzv3cSz6q1Kf1LAAWZoUEB7NsDT3nJ1Xto6_RfD7YLYMaXo-FPoIjv5ojvfhMHVH06UbIThv9gRPelMQugkHHC20LTl9Kny21tum1nofSsRA4O7ocVy4V7luoVnNVzsQd4kynkYOFsxwmyACr5QgdkMB4iP8895RIYxRwGqzkI3vHLVz3yhgjawznvu5h6I',
    description: 'Drawn vectors of charming everyday items in sage green and warm clay hues.',
    duration: '400 Vectors',
    activeSales: 940,
    lessonsCount: 400
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Elena Aris',
    userInitials: 'EA',
    rating: 5,
    date: 'Oct 12, 2024',
    comment: 'Absolutely transformative. The pacing is perfect, and the creator\'s passion really shines through. Highly recommended for anyone looking for a creative outlet.'
  },
  {
    id: 'r2',
    userName: 'James Doe',
    userInitials: 'JD',
    rating: 4,
    date: 'Sep 28, 2024',
    comment: 'Beautifully filmed. I loved the section on sourcing materials sustainably. It really adds value beyond just the weaving techniques.'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'o1',
    buyerName: 'Julianna Hayes',
    buyerInitials: 'JH',
    contentTitle: 'The Art of Hand-Binding: Masterclass',
    date: 'Oct 24, 2024',
    amount: 45.00
  },
  {
    id: 'o2',
    buyerName: 'Marcus Reed',
    buyerInitials: 'MR',
    contentTitle: 'Digital Texture Pack: Earth & Clay',
    date: 'Oct 23, 2024',
    amount: 12.00
  },
  {
    id: 'o3',
    buyerName: 'Elena Luz',
    buyerInitials: 'EL',
    contentTitle: 'Monthly Subscription',
    date: 'Oct 23, 2024',
    amount: 9.99
  }
];

export const INITIAL_FEEDBACK: Feedback[] = [
  {
    id: 'f1',
    username: 'sarah_design',
    comment: 'The textures in this pack are exactly what I needed for my branding project. The organic feel is unmatched!',
    rating: 5,
    replies: ['Thank you so much Sarah! I spent weeks gathering these textures.']
  },
  {
    id: 'f2',
    username: 'crafty_leo',
    comment: 'Loved the Masterclass! Any chance of a part two focusing on dyeing techniques?',
    rating: 4,
    replies: []
  }
];
