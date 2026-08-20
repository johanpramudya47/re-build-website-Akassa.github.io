// ============================================================
// FILE: gallery-venue.js
// DESKRIPSI: Data dan fungsi untuk gallery venue pernikahan
// VERSI: 5.1.0 - Stacked Thumbnails + Dots Maksimal 10
// ============================================================

// ============================================================
// 1. DATA VENUE
// ============================================================
const venues = [
    {
        name: "The Gaia Hotel Bandung",
        type: "Hotel Wedding Venue",
        location: "Jl. Dr. Setiabudi No.430, Ledeng, Kec. Cidadap, Kota Bandung, Jawa Barat 40143",
        venues: 2,
        guest: "150-400",
        rating: 5,
        avatar: "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmp-xrehd6dqDbnkVEuYdD8GfiHvsxV-G-_SOCOOseSz6Fr5o0B3JECStJitVfDgLYGi93eJOnl6_lf3mZxH19gJKB5g2iyGgnZ-bjq3NoeMZ4NHwGAfeLkRHkLGnLnng1JhMy-=s680-w680-h510-rw",
        lightboxItems: [
            { row: 1, 
              type: 'video', 
              title: 'The Gaia Hotel Bandung - Video Tour', 
              desc: 'Hotel Video Company Profile', 
              src: 'https://www.youtube.com/embed/To1jTK_yvlY', 
              poster: 'https://img.youtube.com/vi/To1jTK_yvlY/maxresdefault.jpg', 
              caption: 'The Gaia Hotel Bandung - Video Tour' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Ballroom Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/121865/images800/121865-nriu48wkk1mh.jpg',  
              caption: 'The Gaia Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Ballroom Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/121865/images800/121865-eiy4cpnbbvdy.jpg',  
              caption: 'The Gaia Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Glass House', 
              desc: 'Glass House Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/121863/images800/121863-gkb4erp11xfb.jpg',  
              caption: 'The Gaia Hotel - Glass House' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Glass House', 
              desc: 'Glass House Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/121863/images800/121863-mri7lxw33fl2.jpg',  
              caption: 'The Gaia Hotel - Glass House' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Glass House', 
              desc: 'Glass House Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/121863/images800/121863-s85are1qpk6n.jpg',  
              caption: 'The Gaia Hotel - Glass House' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Altitude Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/114537/images800/114537-w06eu22tto7r.JPG',  
              caption: 'The Gaia Hotel - The Altitude' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Altitude Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/114537/images800/114537-a17gxk3wwr8t.jpg',  
              caption: 'The Gaia Hotel - The Altitude' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Altitude Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/114537/images800/114537-q74xpc0oni5l.JPG',  
              caption: 'The Gaia Hotel - The Altitude' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Altitude Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/114537/images800/114537-d28kco4bav1x.JPG',  
              caption: 'The Gaia Hotel - The Altitude' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Altitude Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/114537/images800/114537-ptk8nby44ho3.JPG',  
              caption: 'The Gaia Hotel - The Altitude' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Altitude Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/114537/images800/114537-t85brf1qql6n.JPG',  
              caption: 'The Gaia Hotel - The Altitude' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'Momono Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117153/images800/117153-p74wo00nmi5k.JPG',  
              caption: 'The Gaia Hotel - Momono' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'Momono Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117153/images800/117153-e3yl15obb71y.jpg',  
              caption: 'The Gaia Hotel - Momono' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'Momono Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117153/images800/117153-a17hyl3xwr8u.jpg',  
              caption: 'The Gaia Hotel - Momono' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'Momono Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117153/images800/117153-ind5hts22ah1.jpg',  
              caption: 'The Gaia Hotel - Momono' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'Momono Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117153/images800/117153-nri7lxw33flh.jpg',  
              caption: 'The Gaia Hotel - Momono' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'Momono Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117153/images800/117153-txo0rfd6qlso.JPG',  
              caption: 'The Gaia Hotel - Momono' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Gaia Hotel Ballroom Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/116871/images800/116871-f30mdp5ccw1y.jpeg',  
              caption: 'The Gaia Hotel - Edelwwiss Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Gaia Hotel Ballroom Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/116871/images800/116871-hlco26qee8gb.JPG',  
              caption: 'The Gaia Hotel - Edelwwiss Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Gaia Hotel Ballroom Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/116871/images800/116871-kof6jvu22cj1.JPG',  
              caption: 'The Gaia Hotel - Edelwwiss Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Gaia Hotel Ballroom Venue', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/116871/images800/116871-vbr1uhg66ou5.jpeg',  
              caption: 'The Gaia Hotel - Edelwwiss Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Gaia Hotel Rooftop Garden', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117151/images800/117151-nsj7myx43gm3.jpg',  
              caption: 'The Gaia Hotel - Rooftop Garden' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Gaia Hotel Rooftop Garden', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117151/images800/117151-swna61dqp3rn.jpeg',  
              caption: 'The Gaia Hotel - Rooftop Garden' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Altitude', 
              desc: 'The Gaia Hotel Rooftop Garden', 
              src: 'https://images.weddingku.com/images/upload/partners/89577/product/117151/images800/117151-typb6fe664s5.jpg',  
              caption: 'The Gaia Hotel - Rooftop Garden' 
            },
            { row: 2, 
              type: 'video', 
              title: 'The Gaia Hotel Bandung - Contoh Wedding', 
              desc: 'Steven & Natasha Wedding', 
              src: 'https://www.youtube.com/embed/79v88GkBrYQ', 
              poster: 'https://i.ytimg.com/vi/79v88GkBrYQ/hq720.jpg', 
              caption: 'The Gaia Hotel Bandung - Contoh Wedding'
            },
            { row: 2, 
              type: 'video', 
              title: 'The Gaia Hotel Bandung - Contoh Wedding', 
              desc: 'RUSLI & ANGELICA Wedding', 
              src: 'https://www.youtube.com/embed/lvO-G0JWovI', 
              poster: 'https://i.ytimg.com/vi/lvO-G0JWovI/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCG9jCaOUhD_PNiS06TcdBebMLbZA', 
              caption: 'The Gaia Hotel Bandung - Contoh Wedding'
            },
            { row: 2, 
              type: 'video', 
              title: 'The Gaia Hotel Bandung - Contoh Wedding', 
              desc: 'Samuel & Michelle\'s Wedding', 
              src: 'https://www.youtube.com/embed/9nA3LK384zE', 
              poster: 'https://i.ytimg.com/vi/9nA3LK384zE/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGGUgZShlMA8=&rs=AOn4CLAbI0LErFdg5mvvTH-bVv__4ALScw', 
              caption: 'The Gaia Hotel Bandung - Contoh Wedding'
            },
            { row: 2, 
              type: 'video', 
              title: 'The Gaia Hotel Bandung - Contoh Wedding', 
              desc: 'Irvan & Michelle Wedding', 
              src: 'https://www.youtube.com/embed/psOAvY6TUn0', 
              poster: 'https://i.ytimg.com/vi/psOAvY6TUn0/hqdefault.jpg?sqp=-oaymwFBCOADEI4CSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CYAC0AWKAgwIABABGFkgYShlMA8=&rs=AOn4CLC0Kv_gHBnXGeBhaKDA3GoaOvwyAA', 
              caption: 'The Gaia Hotel Bandung - Contoh Wedding'
            }
        ]
    },
    {
        name: "Hilton Bandung",
        type: "Hotel Wedding Venue",
        location: "Jl. HOS. Cokroaminoto No.41-43, Arjuna, Kec. Cicendo, Kota Bandung, Jawa Barat 40172",
        venues: 4,
        guest: "100-200",
        rating: 5,
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRABlu-LitI0TJywx_3K0x_sW74MNT4YNNogQ8901QqeJIBCA6o9qTY0VDL&s=10",
        lightboxItems: [
            // ========================================
            // BARIS 1 - Ballroom
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104353/images800/104353-y17gwk3vvq8t.jpg', 
              caption: 'Hilton Bandung - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104353/images800/104353-yd7gwk3vvqxt.jpeg', 
              caption: 'Hilton Bandung - Ballroom' 
            },
            // ========================================
            // BARIS 1 - Poolside
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Poolside', 
              desc: 'Hotel Wedding Pool Side', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104351/images800/104351-otkv40yml2nj.jpg', 
              caption: 'Hilton Bandung - Pool Side' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Poolside', 
              desc: 'Hotel Wedding Pool Side', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104351/images800/104351-xcs1wji77pw6.jpg', 
              caption: 'Hilton Bandung - Pool Side' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Poolside', 
              desc: 'Hotel Wedding Pool Side', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104351/images800/104351-rvmy5dcp53q4.jpg', 
              caption: 'Hilton Bandung - Pool Side' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Poolside', 
              desc: 'Hotel Wedding Pool Side', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104351/images800/104351-qulx50ann3pk.jpeg', 
              caption: 'Hilton Bandung - Pool Side' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Poolside', 
              desc: 'Hotel Wedding Pool Side', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104351/images800/104351-swna6edqp3rn.jpeg', 
              caption: 'Hilton Bandung - Pool Side' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Poolside', 
              desc: 'Hotel Wedding Pool Side', 
              src: 'https://images.weddingku.com/images/upload/partners/48873/product/104351/images800/104351-imdp2trf10h1.jpeg', 
              caption: 'Hilton Bandung - Pool Side' 
            },
            // ========================================
            // BARIS 2 - Contoh Wedding
            // ========================================
            { row: 2, 
              type: 'video', 
              title: 'Hilton Bandung', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/H_2mGXK2kBc', 
              poster: 'https://i.ytimg.com/vi/H_2mGXK2kBc/hq720.jpg', 
              caption: 'Hilton Bandung - Contoh Wedding' 
            }
        ]
    },
    {
        name: "Holiday Inn Bandung",
        type: "Hotel Wedding Venue",
        location: "Jl. Dr. Djunjunan No.96, Pasteur, Kec. Sukajadi, Kota Bandung, Jawa Barat 40162",
        venues: 2,
        guest: "50-200",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/844331170.jpg?k=91511b6ae3419cef42164cbb7f4b8476a2a7ad77f3b9a566a51aa9202e09950c&o=",
        lightboxItems: [
            { row: 1, 
              type: 'video', 
              title: 'Holiday Inn Bandung', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://www.youtube.com/embed/1cGBrAwYqDE', 
              poster: 'https://i.ytimg.com/vi/1cGBrAwYqDE/hq720.jpg', 
              caption: 'Holiday Inn Bandung - Contoh Wedding' 
            },
            { row: 2, 
              type: 'image', 
              title: 'Holiday Inn Bandung', 
              desc: 'Contoh Wedding', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max300/844331170.jpg', 
              caption: 'Holiday Inn Bandung - Tampak Depan' 
            }
        ]
    },
    {
        name: "The Papandayan Hotel",
        type: "Hotel Wedding Venue",
        location: "Jl. Gatot Subroto No.83, Malabar, Kec. Lengkong, Kota Bandung, Jawa Barat 40262",
        venues: 3,
        guest: "300-2000",
        rating: 5,
        avatar: "https://media-cdn.tripadvisor.com/media/photo-s/0b/d6/eb/f4/enjoyed-everything-about.jpg",
        lightboxItems: [
            // ========================================
            // BARIS 1 - Video
            // ========================================
            { row: 1, 
              type: 'video', 
              title: 'The Papandayan Hotel Bandung', 
              desc: 'Hotel Video Company Profile', 
              src: 'https://www.youtube.com/embed/Oy9ld-LHSJ8', 
              poster: 'https://i.ytimg.com/vi/Oy9ld-LHSJ8/hqdefault.jpg', 
              caption: 'The Papandayan Hotel - Company Profile' 
            },
            { row: 1, 
              type: 'video', 
              title: 'The Papandayan Hotel Bandung', 
              desc: 'Hotel Video Company Profile', 
              src: 'https://www.youtube.com/embed/Jlv_fW8B_TU', 
              poster: 'https://i.ytimg.com/vi/Jlv_fW8B_TU/hq720.jpg', 
              caption: 'The Papandayan Hotel - Contoh Wedding' 
            },
            // ========================================
            // BARIS 1 - Ballroom
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-vaqd72fss4up.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-cgw3aml8ytbv.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-kpfr3vui21j1.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-q74xoc0nni5l.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-jofq37thg0ie.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-g40nf65edy2b.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-bfv3yml88sa7.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Ballroom', 
              desc: 'Hotel Wedding Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129403/images800/129403-n63umy8lkf4i.jpg', 
              caption: 'The Papandayan Hotel - Ballroom' 
            },
            // ========================================
            // BARIS 1 - Outdoor
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129369/images800/129369-d28kb54aau0w.jpg', 
              caption: 'The Papandayan Hotel - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129369/images800/129369-sxoa61dqp4rn.jpg', 
              caption: 'The Papandayan Hotel - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129369/images800/129369-w06ev32uto7r.JPG', 
              caption: 'The Papandayan Hotel - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129369/images800/129369-ine5htsgfahd.JPG', 
              caption: 'The Papandayan Hotel - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129369/images800/129369-pul8oba44iok.JPG', 
              caption: 'The Papandayan Hotel - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/37808/product/129369/images800/129369-x16fw32vup8s.JPG', 
              caption: 'The Papandayan Hotel - Outdoor' 
            },
            // ========================================
            // BARIS 2 - Contoh Wedding
            // ========================================
            { row: 2, 
              type: 'image', 
              title: 'The Papandayan Hotel', 
              desc: 'Contoh Wedding', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/523452079.jpg', 
              caption: 'The Papandayan Hotel - Swimming Pool' 
            },
            { row: 2, 
              type: 'image', 
              title: 'The Papandayan Hotel', 
              desc: 'Contoh Wedding', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/523452080.jpg', 
              caption: 'The Papandayan Hotel - Garden' 
            },
            { row: 2, 
              type: 'image', 
              title: 'The Papandayan Hotel', 
              desc: 'Contoh Wedding', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/523452081.jpg', 
              caption: 'The Papandayan Hotel - Lobby' 
            },
            { row: 2, 
              type: 'image', 
              title: 'The Papandayan Hotel', 
              desc: 'Contoh Wedding', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/523452082.jpg', 
              caption: 'The Papandayan Hotel - Suite Room' 
            }
        ]
    },
    {
        name: "Sheraton Bandung Hotel",
        type: "Hotel Wedding Venue",
        location: "Jl. Ir. H. Juanda No.390, Dago, Kecamatan Coblong, Kota Bandung, Jawa Barat 40135",
        venues: 2,
        guest: "100-500",
        rating: 5,
        avatar: "https://www.2bearbear.com/wp-content/uploads/2014/04/Entrance-of-Sheraton-Bandung.jpg",
        lightboxItems: [
            // ========================================
            // BARIS 1 - Video
            // ========================================
            { row: 1, 
              type: 'video', 
              title: 'Sheraton Hotel Bandung', 
              desc: 'Hotel Video Company Profile', 
              src: 'https://www.youtube.com/embed/AmLV9Ns47Jo', 
              poster: 'https://i.ytimg.com/vi/AmLV9Ns47Jo/hq720.jpg', 
              caption: 'Sheraton Bandung - Company Profile' 
            },
            // ========================================
            // BARIS 1 - Outdoor
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-cg8jbn4aytbw.jpg', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-n63ul88kkf4i.jpg', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-gkb4eqp11xf0.jpg', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-gl0nfr5edxfb.JPG', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-osjv4yxl42n3.JPG', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-xdtf83ivu5ws.jpg', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-p74wo00nmi5k.jpg', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-gkb4erp11xf0.jpg', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Outdoor', 
              desc: 'Hotel Wedding Outdoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/98777/images800/98777-bfvi8mk886a7.jpg', 
              caption: 'Sheraton Bandung - Outdoor' 
            },
            // ========================================
            // BARIS 1 - Indoor
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Indoor', 
              desc: 'Hotel Wedding Indoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/114155/images800/114155-cgwj0nm087b8.jpg', 
              caption: 'Sheraton Bandung - Indoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Indoor', 
              desc: 'Hotel Wedding Indoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/114155/images800/114155-ejyl15ocb7dy.jpg', 
              caption: 'Sheraton Bandung - Indoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Indoor', 
              desc: 'Hotel Wedding Indoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/114155/images800/114155-glcn1rqe18f0.jpg', 
              caption: 'Sheraton Bandung - Indoor' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Indoor', 
              desc: 'Hotel Wedding Indoor', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/114155/images800/114155-xdtf8jivu5w6.jpg', 
              caption: 'Sheraton Bandung - Indoor' 
            },
            // ========================================
            // BARIS 1 - Swimming Pool
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Swimming Pool', 
              desc: 'Hotel Wedding Swimming Pool', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/8133/images800/8133-m62tlx8kje4h.jpg', 
              caption: 'Sheraton Bandung - Swimming Pool' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Swimming Pool', 
              desc: 'Hotel Wedding Swimming Pool', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/8133/images800/8133-o63vna8mlg4j.jpg', 
              caption: 'Sheraton Bandung - Swimming Pool' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Swimming Pool', 
              desc: 'Hotel Wedding Swimming Pool', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/8133/images800/8133-p73wn00mmh5k.jpg', 
              caption: 'Sheraton Bandung - Swimming Pool' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Swimming Pool', 
              desc: 'Hotel Wedding Swimming Pool', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/8133/images800/36034_Nd5F64.jpg', 
              caption: 'Sheraton Bandung - Swimming Pool' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Swimming Pool', 
              desc: 'Hotel Wedding Swimming Pool', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/8133/images800/36034_LAdtS2.jpg', 
              caption: 'Sheraton Bandung - Swimming Pool' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Swimming Pool', 
              desc: 'Hotel Wedding Swimming Pool', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/8133/images800/36034_u5ExM9.jpg', 
              caption: 'Sheraton Bandung - Swimming Pool' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Swimming Pool', 
              desc: 'Hotel Wedding Swimming Pool', 
              src: 'https://images.weddingku.com/images/upload/partners/36034/product/8133/images800/36034_7ms3h8.jpg', 
              caption: 'Sheraton Bandung - Swimming Pool' 
            },
            // ========================================
            // BARIS 2 - Contoh Wedding
            // ========================================
            { row: 2, 
              type: 'video', 
              title: 'Sheraton Hotel Bandung', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/Bh_WbaxOhK4', 
              poster: 'https://i.ytimg.com/vi/Bh_WbaxOhK4/hq720.jpg', 
              caption: 'Sheraton Bandung - Contoh Wedding' 
            }
        ]
    },
    {
        name: "Aryaduta Bandung",
        type: "Hotel Wedding Venue",
        location: "Jl. Sumatera No.51, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115",
        venues: 1,
        guest: "50-500",
        rating: 5,
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9gacEI373J696-cyJXvXGAzi2grtRpz-ZDvfN3nwNJg&s",
        lightboxItems: [
            // ========================================
            // BARIS 1 - Room & Facility
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Room & Facility', 
              desc: 'Hotel Room & Facility', 
              src: 'https://images.weddingku.com/images/upload/products/images/32768_jlLmG1.jpg', 
              caption: 'Aryaduta Bandung - Room & Facility' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Room & Facility', 
              desc: 'Hotel Room & Facility', 
              src: 'https://images.weddingku.com/images/upload/products/images/32768_0sPPd2.jpg', 
              caption: 'Aryaduta Bandung - Room & Facility' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Room & Facility', 
              desc: 'Hotel Room & Facility', 
              src: 'https://images.weddingku.com/images/upload/products/images/32768_pJxez9.jpg', 
              caption: 'Aryaduta Bandung - Room & Facility' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Room & Facility', 
              desc: 'Hotel Room & Facility', 
              src: 'https://images.weddingku.com/images/upload/products/images/32768_ceroq0.jpg', 
              caption: 'Aryaduta Bandung - Room & Facility' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Room & Facility', 
              desc: 'Hotel Room & Facility', 
              src: 'https://images.weddingku.com/images/upload/products/images/32768_EM99x5.jpg', 
              caption: 'Aryaduta Bandung - Room & Facility' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Room & Facility', 
              desc: 'Hotel Room & Facility', 
              src: 'https://images.weddingku.com/images/upload/products/images/32768_1IbCs4.jpg', 
              caption: 'Aryaduta Bandung - Room & Facility' 
            },
            // ========================================
            // BARIS 1 - The Garden Swargaloka 1
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'The Garden Swargaloka 1', 
              desc: 'The Garden Swargaloka 1', 
              src: 'https://images.weddingku.com/images/upload/partners/32768/product/102169/images800/102169-uypc62fsr4tp.jpeg', 
              caption: 'Aryaduta Bandung - The Garden Swargaloka 1' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Garden Swargaloka 1', 
              desc: 'The Garden Swargaloka 1', 
              src: 'https://images.weddingku.com/images/upload/partners/32768/product/102169/images800/102169-wbr1vih77ov6.jpeg', 
              caption: 'Aryaduta Bandung - The Garden Swargaloka 1' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Garden Swargaloka 1', 
              desc: 'The Garden Swargaloka 1', 
              src: 'https://images.weddingku.com/images/upload/partners/32768/product/102169/images800/102169-bgw3aml88ta7.jpeg', 
              caption: 'Aryaduta Bandung - The Garden Swargaloka 1' 
            },
            // ========================================
            // BARIS 1 - The Garden Swargaloka 2
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'The Garden Swargaloka 2', 
              desc: 'The Garden Swargaloka 2', 
              src: 'https://images.weddingku.com/images/upload/partners/32768/product/99005/images800/99005-c28jbn4ayt0w.jpeg', 
              caption: 'Aryaduta Bandung - The Garden Swargaloka 2' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Garden Swargaloka 2', 
              desc: 'The Garden Swargaloka 2', 
              src: 'https://images.weddingku.com/images/upload/partners/32768/product/99005/images800/99005-nri7lyw33fm2.jpeg', 
              caption: 'Aryaduta Bandung - The Garden Swargaloka 2' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Garden Swargaloka 2', 
              desc: 'The Garden Swargaloka 2', 
              src: 'https://images.weddingku.com/images/upload/partners/32768/product/99005/images800/99005-x06fv32uup7s.JPG', 
              caption: 'Aryaduta Bandung - The Garden Swargaloka 2' 
            },
            // ========================================
            // BARIS 2 - Contoh Wedding
            // ========================================
            { row: 2, 
              type: 'video', 
              title: 'Aryaduta Bandung', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/sPEFfoJRWiw', 
              poster: 'https://i.ytimg.com/vi/sPEFfoJRWiw/hq720.jpg', 
              caption: 'Aryaduta Bandung - Contoh Wedding' 
            }
        ]
    },
    {
        name: "The Trans Luxury Hotel",
        type: "Hotel Wedding Venue",
        location: "Jl. Gatot Subroto No.289, Cibangkong, Kec. Batununggal, Kota Bandung, Jawa Barat 40273",
        venues: 2,
        guest: "100-3000",
        rating: 5,
        avatar: "https://davysukamta.com/wp-content/uploads/2020/09/hotel-trans-bandung.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'video', 
              title: 'The Trans Luxury Hotel', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://www.youtube.com/embed/OnVH8-BEYEs?autoplay=0&mute=0&controls=1&loop=0&rel=0&modestbranding=1', 
              poster: 'https://i.ytimg.com/vi/OnVH8-BEYEs/hq720.jpg', 
              caption: 'The Trans Luxury Hotel - Wedding Video' 
            },
            { row: 2, 
              type: 'image', 
              title: 'The Trans Luxury Hotel', 
              desc: 'Contoh Wedding', 
              src: 'https://davysukamta.com/wp-content/uploads/2020/09/hotel-trans-bandung.jpg', 
              caption: 'The Trans Luxury Hotel - Tampak Depan' 
            }
        ]
    },
    {
        name: "Fave Hotel Hypersquare",
        type: "Hotel Wedding Venue",
        location: "Paskal Hyper Square, Jl. Pasir Kaliki No.25 - 27, Ciroyom, Kec. Andir, Kota Bandung, Jawa Barat 40181",
        venues: 1,
        guest: "250-750",
        rating: 5,
        avatar: "https://media-cdn.tripadvisor.com/media/photo-p/04/ae/d3/85/favehotel-ltc-glodok.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Fave Hotel Hypersquare', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://media-cdn.tripadvisor.com/media/photo-p/04/ae/d3/85/favehotel-ltc-glodok.jpg', 
              caption: 'Fave Hotel Hypersquare - Tampak Depan' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Fave Hotel Hypersquare Bandung', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/Jjz1FrgrZAs', 
              poster: 'https://i.ytimg.com/vi/Jjz1FrgrZAs/hq720.jpg', 
              caption: 'Fave Hotel Hypersquare - Contoh Wedding' 
            }
        ]
    },
    {
        name: "Marbella Suites",
        type: "Hotel Wedding Venue",
        location: "Jl. Sentra Dago Pakar Raya, Mekarsaluyu, Kec. Cimenyan, Kabupaten Bandung, Jawa Barat 40198",
        venues: 3,
        guest: "50-1500",
        rating: 4.9,
        avatar: "https://i0.wp.com/amyunus.com/wp-content/uploads/2017/04/img_20170428_0624572-1280x720-1.jpg?fit=1200%2C675&ssl=1&w=640",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Marbella Suites', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://i0.wp.com/amyunus.com/wp-content/uploads/2017/04/img_20170428_0624572-1280x720-1.jpg?fit=1200%2C675&ssl=1&w=640', 
              caption: 'Marbella Suites - Tampak Depan' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Marbella Suites Bandung', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/AiCsvcy2wiA', 
              poster: 'https://i.ytimg.com/vi/AiCsvcy2wiA/hq720.jpg', 
              caption: 'Marbella Suites Bandung - Contoh Wedding' 
            }
        ]
    },
    {
        name: "GH Universal Hotel",
        type: "Hotel Wedding Venue",
        location: "Jl. Dr. Setiabudi No.376, Ledeng, Kec. Cidadap, Kota Bandung, Jawa Barat 40143",
        venues: 1,
        guest: "200-400",
        rating: 5,
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEJEEzH402fqFXvGhOWuIq59lKFGaaq3H6JUfMDsq1H_pxYoSComkP7Qb-&s=10",
        lightboxItems: [
            { row: 1, 
              type: 'video', 
              title: 'GH Universal Hotel Bandung', 
              desc: 'Hotel Video Company Profile', 
              src: 'https://www.youtube.com/embed/biHlZwZdzBU', 
              poster: 'https://i.ytimg.com/vi/biHlZwZdzBU/hq720.jpg', 
              caption: 'GH Universal Hotel - Company Profile' 
            },
            { row: 1, 
              type: 'image', 
              title: 'GH Universal Hotel', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEJEEzH402fqFXvGhOWuIq59lKFGaaq3H6JUfMDsq1H_pxYoSComkP7Qb-&s=10', 
              caption: 'GH Universal Hotel - Tampak Depan' 
            },
            { row: 2, 
              type: 'video', 
              title: 'GH Universal Hotel Bandung', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/tIWKSZiS4Ag', 
              poster: 'https://i.ytimg.com/vi/tIWKSZiS4Ag/hq720.jpg', 
              caption: 'GH Universal Hotel - Contoh Wedding' 
            }
        ]
    },
    {
        name: "Puteri Gunung Hotel",
        type: "Hotel Wedding Venue",
        location: "Jl. Raya Tangkuban Parahu No.KM 16-17, Cibogo, Kec. Lembang, Kabupaten Bandung Barat, Jawa Barat",
        venues: 1,
        guest: "300-1500",
        rating: 5,
        avatar: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/75/c6/21/entrance-hotel.jpg?w=500&h=-1&s=1",
        lightboxItems: [
            { row: 1, 
              type: 'video', 
              title: 'Puteri Gunung Hotel Bandung', 
              desc: 'Hotel Video Company Profile', 
              src: 'https://www.youtube.com/embed/u6yEMWLRlhc', 
              poster: 'https://i.ytimg.com/vi/u6yEMWLRlhc/hq720.jpg', 
              caption: 'Puteri Gunung Hotel - Company Profile' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Puteri Gunung Hotel', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/75/c6/21/entrance-hotel.jpg?w=500&h=-1&s=1', 
              caption: 'Puteri Gunung Hotel - Tampak Depan' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Contoh Wedding', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/PpWc9hJwNdQ', 
              poster: 'https://i.ytimg.com/vi/PpWc9hJwNdQ/hq720.jpg', 
              caption: 'Puteri Gunung Hotel - Contoh Wedding' 
            }
        ]
    },
    {
        name: "InterContinental Bandung",
        type: "Hotel Wedding Venue",
        location: "Jalan Resor Dago Pakar Raya 2B Resor Dago Pakar, Jl. Raya Resort, Mekarsaluyu, Kec. Cimenyan, Kota Bandung, Jawa Barat 40198",
        venues: 5,
        guest: "200-800",
        rating: 4.8,
        avatar: "https://i0.wp.com/pinterpoin.com/wp-content/uploads/2026/02/IMG_1638.jpeg?resize=1024%2C768&ssl=1",
        lightboxItems: [
            // ========================================
            // BARIS 1 - Video
            // ========================================
            { row: 1, 
              type: 'video', 
              title: 'Company Profile', 
              desc: 'Hotel Video Company Profile', 
              src: 'https://www.youtube.com/embed/rPabZL1ylk8', 
              poster: 'https://i.ytimg.com/vi/rPabZL1ylk8/hqdefault.jpg', 
              caption: 'InterContinental - Company Profile' 
            },
            // ========================================
            // BARIS 1 - Grand Ballroom
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Grand Ballroom', 
              desc: 'Grand Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62443/images800/62443-qulx5cb543p4.jpeg', 
              caption: 'InterContinental - Grand Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Grand Ballroom', 
              desc: 'Grand Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62443/images800/62443-lpg6jvu32dk2.jpeg', 
              caption: 'InterContinental - Grand Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Grand Ballroom', 
              desc: 'Grand Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62443/images800/62443-d28kb54aau0w.jpg', 
              caption: 'InterContinental - Grand Ballroom' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Grand Ballroom', 
              desc: 'Grand Ballroom', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62443/images800/62443-xdtf8jiv75w6.jpeg', 
              caption: 'InterContinental - Grand Ballroom' 
            },
            // ========================================
            // BARIS 1 - Wedding Hall
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-o63vn08mlh4j.JPG', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-sxo0redqplrn.jpg', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-xcs1vjh77pw6.JPG', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-bfvi0ml886a7.jpg', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-t85bsf1rql6o.jpg', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-rvmy5dc553q4.jpg', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-jneq2tsgg0i1.jpg', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-dix3conbaucx.jpg', 
              caption: 'InterContinental - Wedding Hall' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Wedding Hall', 
              desc: 'Wedding Hall', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62441/images800/62441-dhx3conbaucx.jpeg', 
              caption: 'InterContinental - Wedding Hall' 
            },
            // ========================================
            // BARIS 1 - The Diamond
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-kofr3vthh0j1.jpg', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-i41ph76gfb2d.jpg', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-dhx3bon00ucx.jpg', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-v06du22tsn7q.JPG', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-in1pht6gfahd.jpg', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-d28kb44aau0w.jpg', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-txo0rfd65ls5.jpg', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-uaqc7gfs64t5.jpeg', 
              caption: 'InterContinental - The Diamond' 
            },
            { row: 1, 
              type: 'image', 
              title: 'The Diamond', 
              desc: 'The Diamond', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/62437/images800/62437-kof6iuthhcie.jpeg', 
              caption: 'InterContinental - The Diamond' 
            },
            // ========================================
            // BARIS 1 - Putting Green
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Putting Green', 
              desc: 'Putting Green', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/54829/images800/54829-y16fwj3vvq8s.jpg', 
              caption: 'InterContinental - Putting Green' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Putting Green', 
              desc: 'Putting Green', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/54829/images800/54829-x1sfv32uup8s.jpeg', 
              caption: 'InterContinental - Putting Green' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Putting Green', 
              desc: 'Putting Green', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/54829/images800/54829-m52skw7jje3g.jpg', 
              caption: 'InterContinental - Putting Green' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Putting Green', 
              desc: 'Putting Green', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/54829/images800/54829-nri7lxw33fl2.jpg', 
              caption: 'InterContinental - Putting Green' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Putting Green', 
              desc: 'Putting Green', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/54829/images800/54829-x06fvi2uup7r.jpg', 
              caption: 'InterContinental - Putting Green' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Putting Green', 
              desc: 'Putting Green', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/54829/images800/54829-q7mxp00oni5l.jpg', 
              caption: 'InterContinental - Putting Green' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Putting Green', 
              desc: 'Putting Green', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/54829/images800/54829-p73wnb8mmh5k.jpg', 
              caption: 'InterContinental - Putting Green' 
            },
            // ========================================
            // BARIS 1 - Hotel Exterior Facade
            // ========================================
            { row: 1, 
              type: 'image', 
              title: 'Hotel Exterior Facade', 
              desc: 'Hotel Exterior Facade', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/16379/images800/16379-sw5are1qpkrn.JPG', 
              caption: 'InterContinental - Hotel Exterior Facade' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Hotel Exterior Facade', 
              desc: 'Hotel Exterior Facade', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/16379/images800/56729_rZHYEz.jpg', 
              caption: 'InterContinental - Hotel Exterior Facade' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Hotel Exterior Facade', 
              desc: 'Hotel Exterior Facade', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/16379/images800/16379-sxoa6edq53r4.JPG', 
              caption: 'InterContinental - Hotel Exterior Facade' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Hotel Exterior Facade', 
              desc: 'Hotel Exterior Facade', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/16379/images800/16379-xcsf73huu5ws.jpg', 
              caption: 'InterContinental - Hotel Exterior Facade' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Hotel Exterior Facade', 
              desc: 'Hotel Exterior Facade', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/16379/images800/16379-ptk7nby44ho3.jpg', 
              caption: 'InterContinental - Hotel Exterior Facade' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Hotel Exterior Facade', 
              desc: 'Hotel Exterior Facade', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/16379/images800/16379-n63umy8lkf4i.jpg', 
              caption: 'InterContinental - Hotel Exterior Facade' 
            },
            { row: 1, 
              type: 'image', 
              title: 'Hotel Exterior Facade', 
              desc: 'Hotel Exterior Facade', 
              src: 'https://images.weddingku.com/images/upload/partners/56729/product/16379/images800/56729_doiDdz.jpg', 
              caption: 'InterContinental - Hotel Exterior Facade' 
            },
            // ========================================
            // BARIS 2 - Contoh Wedding
            // ========================================
            { row: 2, 
              type: 'video', 
              title: 'Contoh Wedding', 
              desc: 'Hotel Wedding Video', 
              src: 'https://www.youtube.com/embed/pvbC9MaVDbs?autoplay=0&mute=0&controls=1&loop=0&rel=0&modestbranding=1', 
              poster: 'https://i0.wp.com/pinterpoin.com/wp-content/uploads/2026/02/IMG_1638.jpeg?resize=1024%2C768&ssl=1', 
              caption: 'InterContinental Bandung - Contoh Wedding' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Contoh Wedding', 
              desc: 'Dhea & Arda Wedding', 
              src: 'https://www.youtube.com/embed/RBR_j0FhHrY', 
              poster: 'https://i.ytimg.com/vi/RBR_j0FhHrY/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAeAP1rhfbL_uEe_z-1i_yi5ZCyQQ', 
              caption: 'InterContinental Bandung - Contoh Wedding' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Contoh Wedding', 
              desc: 'Ade & Fitri Wedding', 
              src: 'https://www.youtube.com/embed/rZVq4Zo5CQA', 
              poster: 'https://i.ytimg.com/vi/rZVq4Zo5CQA/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDev3jCQ1nQRAxTco0rByqKGoCAmA', 
              caption: 'InterContinental Bandung - Contoh Wedding' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Contoh Wedding', 
              desc: 'Harry & Vita Wedding', 
              src: 'https://www.youtube.com/embed/mDYowoXH_Cc', 
              poster: 'https://i.ytimg.com/vi/mDYowoXH_Cc/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCVVeCnkptKY_BcZitsMnYBb8U0vA', 
              caption: 'InterContinental Bandung - Contoh Wedding' 
            }
        ]
    },

    // ============================================================
    // JAKARTA HOTELS
    // ============================================================
    {
        name: "Hotel Mulia Senayan",
        type: "Hotel Wedding Venue",
        location: "Jalan Asia Afrika No. 40, Gelora, Tanah Abang, Jakarta Pusat",
        venues: 3,
        guest: "200-2000",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/107545139.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Hotel Mulia Senayan', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/107545139.jpg', 
              caption: 'Hotel Mulia Senayan - Ballroom' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Hotel Mulia Senayan', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/example', 
              poster: 'https://img.youtube.com/vi/example/hqdefault.jpg', 
              caption: 'Hotel Mulia Senayan - Contoh Wedding' 
            }
        ]
    },
    {
        name: "Hotel Indonesia Kempinski Jakarta",
        type: "Hotel Wedding Venue",
        location: "Jalan MH Thamrin No.1, Jakarta 10310",
        venues: 4,
        guest: "150-1500",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/248727146.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Hotel Indonesia Kempinski', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/248727146.jpg', 
              caption: 'Kempinski - Ballroom' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Kempinski Jakarta', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/example2', 
              poster: 'https://img.youtube.com/vi/example2/hqdefault.jpg', 
              caption: 'Kempinski Jakarta - Contoh Wedding' 
            }
        ]
    },
    {
        name: "Hotel Indonesia Kempinski Jakarta",
        type: "Hotel Wedding Venue",
        location: "Jalan MH Thamrin No.1, Jakarta 10310",
        venues: 4,
        guest: "150-1500",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/248727146.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Hotel Indonesia Kempinski', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/248727146.jpg', 
              caption: 'Kempinski - Ballroom' 
            },
            { row: 2, 
              type: 'video', 
              title: 'Kempinski Jakarta', 
              desc: 'Contoh Wedding', 
              src: 'https://www.youtube.com/embed/example2', 
              poster: 'https://img.youtube.com/vi/example2/hqdefault.jpg', 
              caption: 'Kempinski Jakarta - Contoh Wedding' 
            }
        ]
    },
    {
        name: "Four Seasons Hotel Jakarta",
        type: "Hotel Wedding Venue",
        location: "Jl. Jenderal Gatot Subroto No.18, Kuningan Barat, Mampang Prapatan, Jakarta Selatan",
        venues: 3,
        guest: "100-1200",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/297425597.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Four Seasons Jakarta', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/297425597.jpg', 
              caption: 'Four Seasons - Ballroom' 
            }
        ]
    },
    {
        name: "The Langham, Jakarta",
        type: "Hotel Wedding Venue",
        location: "District 8 SCBD, Lot 28, 12190 Jakarta, Indonesia",
        venues: 2,
        guest: "100-800",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/296476474.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'The Langham Jakarta', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/296476474.jpg', 
              caption: 'The Langham - Ballroom' 
            }
        ]
    },
    {
        name: "The Ritz-Carlton Jakarta, Pacific Place",
        type: "Hotel Wedding Venue",
        location: "Jl. Jenderal Sudirman Kav. 52-53, Senayan, Kebayoran Baru, Jakarta Selatan",
        venues: 3,
        guest: "150-1000",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/289974097.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Ritz-Carlton Pacific Place', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/289974097.jpg', 
              caption: 'Ritz-Carlton - Ballroom' 
            }
        ]
    },
    {
        name: "Raffles Jakarta",
        type: "Hotel Wedding Venue",
        location: "Jl. Prof. Dr. Satrio No. Kav 3-5, Karet Kuningan, Setiabudi, Jakarta Selatan",
        venues: 2,
        guest: "100-600",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/210124268.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Raffles Jakarta', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/210124268.jpg', 
              caption: 'Raffles - Ballroom' 
            }
        ]
    },
    {
        name: "The St. Regis Jakarta",
        type: "Hotel Wedding Venue",
        location: "Jl. HR. Rasuna Said No. 4 Blok Kav. B, Setiabudi, Jakarta Selatan",
        venues: 3,
        guest: "100-800",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/204665729.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'St. Regis Jakarta', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/204665729.jpg', 
              caption: 'St. Regis - Ballroom' 
            }
        ]
    },
    {
        name: "Pullman Jakarta Central Park",
        type: "Hotel Wedding Venue",
        location: "Jl. Letjen S. Parman Kav. 28, Tanjung Duren Selatan, Grogol Petamburan, Jakarta Barat",
        venues: 3,
        guest: "200-1500",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/203752902.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Pullman Central Park', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/203752902.jpg', 
              caption: 'Pullman - Ballroom' 
            }
        ]
    },

    // ============================================================
    // BALI HOTELS - UBUD
    // ============================================================
    {
        name: "Mandapa, a Ritz-Carlton Reserve",
        type: "Hotel Wedding Venue",
        location: "Jalan Raya Kedewatan, Banjar Pendem, Kedewatan, Ubud, Gianyar, Bali",
        venues: 2,
        guest: "50-300",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/146450470.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Mandapa Ritz-Carlton Reserve', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/146450470.jpg', 
              caption: 'Mandapa - Wedding Venue' 
            }
        ]
    },
    {
        name: "Capella Ubud, Bali",
        type: "Hotel Wedding Venue",
        location: "Jl. RY Dalem, Kelusa, Payangan, Gianyar, Bali",
        venues: 2,
        guest: "30-200",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/211674802.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Capella Ubud', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/211674802.jpg', 
              caption: 'Capella Ubud - Wedding Venue' 
            }
        ]
    },
    {
        name: "Four Seasons Resort Bali at Sayan",
        type: "Hotel Wedding Venue",
        location: "Jl. Raya Sayan, Sayan, Ubud, Gianyar, Bali",
        venues: 3,
        guest: "100-500",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/290646717.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Four Seasons Sayan', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/290646717.jpg', 
              caption: 'Four Seasons Sayan - Wedding Venue' 
            }
        ]
    },
    {
        name: "Hanging Gardens of Bali",
        type: "Hotel Wedding Venue",
        location: "Buahan, Payangan, Gianyar Regency, Bali 80571",
        venues: 2,
        guest: "50-200",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/189384512.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Hanging Gardens Bali', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/189384512.jpg', 
              caption: 'Hanging Gardens - Wedding Venue' 
            }
        ]
    },
    {
        name: "COMO Shambhala Estate",
        type: "Hotel Wedding Venue",
        location: "Banjar Begawan, Desa Melinggih Kelod, Payangan, Gianyar, Bali",
        venues: 2,
        guest: "50-150",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/232350182.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'COMO Shambhala Estate', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/232350182.jpg', 
              caption: 'COMO Shambhala - Wedding Venue' 
            }
        ]
    },
    {
        name: "Amandari",
        type: "Hotel Wedding Venue",
        location: "Kedewatan, Ubud, Gianyar, Bali 80571",
        venues: 2,
        guest: "50-250",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/228613731.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Amandari', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/228613731.jpg', 
              caption: 'Amandari - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // BALI HOTELS - NUSA DUA, JIMBARAN & ULUWATU
    // ============================================================
    {
        name: "The Laguna, Nusa Dua",
        type: "Hotel Wedding Venue",
        location: "Kawasan Wisata Nusa Dua Lot N2, Nusa Dua, Badung, Bali 80363",
        venues: 4,
        guest: "150-1000",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/235499125.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'The Laguna Nusa Dua', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/235499125.jpg', 
              caption: 'The Laguna - Wedding Venue' 
            }
        ]
    },
    {
        name: "Bvlgari Resort Bali",
        type: "Hotel Wedding Venue",
        location: "Jl. Goa Lempeh, Pecatu, Kuta Selatan, Badung, Bali",
        venues: 2,
        guest: "50-300",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/256008568.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Bvlgari Resort Bali', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/256008568.jpg', 
              caption: 'Bvlgari Resort - Wedding Venue' 
            }
        ]
    },
    {
        name: "Raffles Bali",
        type: "Hotel Wedding Venue",
        location: "Jalan Karang Mas Sejahtera, Jimbaran, Kuta Selatan, Badung, Bali",
        venues: 2,
        guest: "50-250",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/324333285.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Raffles Bali', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/324333285.jpg', 
              caption: 'Raffles Bali - Wedding Venue' 
            }
        ]
    },
    {
        name: "Amankila",
        type: "Hotel Wedding Venue",
        location: "Manggis, Karangasem, Bali 80871",
        venues: 2,
        guest: "50-200",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/235681540.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Amankila', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/235681540.jpg', 
              caption: 'Amankila - Wedding Venue' 
            }
        ]
    },
    {
        name: "Four Seasons Resort Bali at Jimbaran Bay",
        type: "Hotel Wedding Venue",
        location: "Jimbaran, Kuta Selatan, Badung, Bali",
        venues: 3,
        guest: "100-500",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/300403863.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Four Seasons Jimbaran', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/300403863.jpg', 
              caption: 'Four Seasons Jimbaran - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // BALI HOTELS - SANUR, SEMINYAK & LAINNYA
    // ============================================================
    {
        name: "Maya Sanur Resort & Spa",
        type: "Hotel Wedding Venue",
        location: "Jl. Danau Tamblingan No.89, Sanur, Denpasar Selatan, Bali",
        venues: 2,
        guest: "100-400",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/327496605.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Maya Sanur', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/327496605.jpg', 
              caption: 'Maya Sanur - Wedding Venue' 
            }
        ]
    },
    {
        name: "Andaz Bali",
        type: "Hotel Wedding Venue",
        location: "Jl. Danau Tamblingan No.89, Sanur, Denpasar Selatan, Bali",
        venues: 2,
        guest: "100-500",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/324773329.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Andaz Bali', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/324773329.jpg', 
              caption: 'Andaz Bali - Wedding Venue' 
            }
        ]
    },
    {
        name: "The Legian Seminyak",
        type: "Hotel Wedding Venue",
        location: "Jl. Kayu Aya, Seminyak, Kuta, Badung, Bali",
        venues: 2,
        guest: "50-300",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/285780535.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'The Legian Seminyak', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/285780535.jpg', 
              caption: 'The Legian - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // YOGYAKARTA HOTELS
    // ============================================================
    {
        name: "Amanjiwo",
        type: "Hotel Wedding Venue",
        location: "Jl. Magelang KM. 11, Borobudur, Magelang, Jawa Tengah",
        venues: 2,
        guest: "50-300",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/327942945.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Amanjiwo', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/327942945.jpg', 
              caption: 'Amanjiwo - Wedding Venue' 
            }
        ]
    },
    {
        name: "The Phoenix Hotel Yogyakarta",
        type: "Hotel Wedding Venue",
        location: "Jl. Jend. Sudirman No.9, Kepatihan, Danurejan, Yogyakarta",
        venues: 3,
        guest: "150-800",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/246036471.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'The Phoenix Hotel', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/246036471.jpg', 
              caption: 'The Phoenix - Wedding Venue' 
            }
        ]
    },
    {
        name: "Hotel Tentrem Yogyakarta",
        type: "Hotel Wedding Venue",
        location: "Jl. Magelang KM. 8.4, Mlati, Sleman, Yogyakarta",
        venues: 3,
        guest: "150-700",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/186530395.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Hotel Tentrem', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/186530395.jpg', 
              caption: 'Hotel Tentrem - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // SEMARANG HOTELS
    // ============================================================
    {
        name: "Padma Hotel Semarang",
        type: "Hotel Wedding Venue",
        location: "Jl. Sultan Agung No.40, Semarang, Jawa Tengah",
        venues: 2,
        guest: "100-500",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/225131999.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Padma Hotel Semarang', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/225131999.jpg', 
              caption: 'Padma Hotel - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // SURABAYA HOTELS
    // ============================================================
    {
        name: "JW Marriott Surabaya",
        type: "Hotel Wedding Venue",
        location: "Jl. Embong Malang No.85-89, Kedungdoro, Tegalsari, Surabaya, Jawa Timur",
        venues: 3,
        guest: "200-1000",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/189447412.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'JW Marriott Surabaya', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/189447412.jpg', 
              caption: 'JW Marriott - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // MEDAN HOTELS
    // ============================================================
    {
        name: "JW Marriott Medan",
        type: "Hotel Wedding Venue",
        location: "Jl. Putri Hijau No.10, Kesawan, Medan Barat, Medan, Sumatera Utara",
        venues: 3,
        guest: "150-800",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/300674711.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'JW Marriott Medan', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/300674711.jpg', 
              caption: 'JW Marriott Medan - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // SUMBA HOTELS
    // ============================================================
    {
        name: "NIHI Sumba",
        type: "Hotel Wedding Venue",
        location: "Desa Hobawawi, Kec. Wanokaka, Kab. Sumba Barat, Nusa Tenggara Timur",
        venues: 2,
        guest: "50-200",
        rating: 5,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/321139829.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'NIHI Sumba', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/321139829.jpg', 
              caption: 'NIHI Sumba - Wedding Venue' 
            }
        ]
    },

    // ============================================================
    // LABUAN BAJO HOTELS
    // ============================================================
    {
        name: "Plataran Komodo Resort & Spa",
        type: "Hotel Wedding Venue",
        location: "Waecicu Beach, Labuan Bajo, Manggarai Barat, Nusa Tenggara Timur",
        venues: 2,
        guest: "50-200",
        rating: 4.9,
        avatar: "https://cf.bstatic.com/xdata/images/hotel/max300/260827515.jpg",
        lightboxItems: [
            { row: 1, 
              type: 'image', 
              title: 'Plataran Komodo', 
              desc: 'Hotel Wedding Venue', 
              src: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/260827515.jpg', 
              caption: 'Plataran Komodo - Wedding Venue' 
            }
        ]
    }
];

// ============================================================
// 2. VARIABLES
// ============================================================
let filteredVenues = [...venues];
let currentFilter = { location: 'Bandung', 
                      venueType: 'Hotel Wedding Venue' };

// State lightbox
var lightboxState = {
    currentIndex: 0,
    currentType: 'indoor',
    items: [],
    isOpen: false
};

// ============================================================
// 3. FUNGSI UTILITY
// ============================================================
function getInitials(name) {
    var words = name.split(' ');
    if (words.length >= 2) {
        return (words[0][0] + words[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

// ============================================================
// 4. FUNGSI UNTUK MENGELOMPOKKAN ITEM BERDASARKAN DESKRIPSI
// ============================================================
function groupItemsByDesc(items) {
    var grouped = {};
    var ungrouped = [];
    
    items.forEach(function(item) {
        var key = item.desc || 'default';
        if (!grouped[key]) {
            grouped[key] = [];
        }
        grouped[key].push(item);
    });
    
    return grouped;
}

// ============================================================
// 5. LIGHTBOX FUNCTIONS - DUA BARIS DENGAN STACKED THUMBNAILS
// ============================================================
function renderLightboxSlides(items) {
    var track = document.getElementById('lightboxTrack');
    if (!track) return;
    track.innerHTML = '';
    
    items.forEach(function(item, index) {
        var slide = document.createElement('div');
        slide.className = 'venue-lightbox-slide';
        if (item.type === 'video') {
            slide.classList.add('venue-video-slide');
            slide.innerHTML = `
                <div class="venue-video-wrapper">
                    <iframe 
                        src="${item.src}" 
                        frameborder="0" 
                        allow="accelerometer; 
                               autoplay; 
                               clipboard-write; 
                               encrypted-media; 
                               gyroscope; 
                               picture-in-picture; 
                               web-share" 
                        allowfullscreen
                        loading="lazy"
                        title="${item.title}">
                    </iframe>
                </div>
                <div class="venue-lightbox-slide-caption">${item.caption || ''}</div>
            `;
        } else {
            slide.innerHTML = `
                <img src="${item.src}" 
                     alt="${item.title}" 
                     loading="lazy" 
                     onerror="this.style.display='none'" />
                <div class="venue-lightbox-slide-caption">${item.caption || ''}</div>
            `;
        }
        slide.dataset.index = index;
        track.appendChild(slide);
    });
}

function renderLightboxThumbnails(items) {
    var container = document.getElementById('lightboxThumbnails');
    if (!container) return;
    container.innerHTML = '';
    
    if (!items || items.length === 0) return;
    
    // ============================================================
    // PEMBAGIAN BERDASARKAN row: 1 atau row: 2
    // ============================================================
    var row1Items = [];
    var row2Items = [];
    var itemsWithoutRow = [];
    
    items.forEach(function(item) {
        if (item.row === 1) {
            row1Items.push(item);
        } else if (item.row === 2) {
            row2Items.push(item);
        } else {
            itemsWithoutRow.push(item);
        }
    });
    
    if (itemsWithoutRow.length > 0) {
        row1Items = row1Items.concat(itemsWithoutRow);
    }
    
    // ============================================================
    // FUNGSI RENDER ROW DENGAN STACK
    // ============================================================
    function renderRowWithStack(rowItems, isSecondary) {
        var row = document.createElement('div');
        row.className = isSecondary ? 
            'venue-lightbox-thumb-row-secondary' : 
            'venue-lightbox-thumb-row';
        
        // Label
        var label = document.createElement('span');
        label.className = 'venue-lightbox-thumb-label';
        
        // Tentukan label berdasarkan row
        if (isSecondary) {
            label.innerHTML = '🧡 Wedding';
        } else {
            label.innerHTML = '🏛 Foto & Video Venue';
        }
        row.appendChild(label);
        
        // Kelompokkan item berdasarkan desc
        var grouped = groupItemsByDesc(rowItems);
        var descKeys = Object.keys(grouped);
        
        descKeys.forEach(function(descKey) {
            var group = grouped[descKey];
            var firstItem = group[0];
            var actualIndex = items.indexOf(firstItem);
            if (actualIndex === -1) return;
            
            // Jika hanya 1 item dalam group, tampilkan sebagai thumbnail biasa
            if (group.length === 1) {
                var thumb = document.createElement('div');
                thumb.className = isSecondary ? 
                    'venue-lightbox-thumb-secondary' : 
                    'venue-lightbox-thumb';
                if (actualIndex === 0) thumb.classList.add('active');
                
                var imgSrc = firstItem.type === 'video' ? 
                    firstItem.poster || firstItem.src : 
                    firstItem.src;
                
                thumb.innerHTML = `
                    <img src="${imgSrc}" 
                         alt="${firstItem.title}" 
                         loading="lazy" 
                         onerror="this.style.display='none'" />
                    ${firstItem.type === 'video' ? '<div class="thumb-video-badge">▶</div>' : ''}
                `;
                thumb.dataset.index = actualIndex;
                thumb.title = firstItem.title;
                thumb.addEventListener('click', function(e) {
                    e.stopPropagation();
                    var idx = parseInt(this.dataset.index);
                    if (!isNaN(idx)) {
                        goToLightboxSlide(idx);
                    }
                });
                row.appendChild(thumb);
            } 
            // Jika lebih dari 1 item dalam group, tampilkan sebagai stack
            else {
                var stack = document.createElement('div');
                stack.className = isSecondary ? 
                    'venue-lightbox-thumb-secondary-stack' : 
                    'venue-lightbox-thumb-stack';
                if (actualIndex === 0) stack.classList.add('active');
                
                // Buat stack images
                var stackImages = document.createElement('div');
                stackImages.className = 'stack-images';
                
                // Tampilkan maksimal 3 gambar dalam stack
                var maxImages = Math.min(group.length, 3);
                for (var i = 0; i < maxImages; i++) {
                    var item = group[i];
                    var imgSrc = item.type === 'video' ? 
                        item.poster || item.src : 
                        item.src;
                    var img = document.createElement('img');
                    img.src = imgSrc;
                    img.alt = item.title;
                    img.loading = 'lazy';
                    img.onerror = function() { this.style.display = 'none'; };
                    stackImages.appendChild(img);
                }
                
                // Tambahkan jumlah gambar jika lebih dari 3
                if (group.length > 3) {
                    var countBadge = document.createElement('span');
                    countBadge.className = 'stack-count';
                    countBadge.textContent = '+' + (group.length - 3);
                    stackImages.appendChild(countBadge);
                }
                
                // Tambahkan badge video jika ada video dalam group
                var hasVideo = group.some(function(item) { return item.type === 'video'; });
                if (hasVideo) {
                    var videoBadge = document.createElement('div');
                    videoBadge.className = 'thumb-video-badge';
                    videoBadge.textContent = '▶';
                    stackImages.appendChild(videoBadge);
                }
                
                stack.appendChild(stackImages);
                stack.dataset.index = actualIndex;
                stack.title = descKey + ' (' + group.length + ' items)';
                stack.addEventListener('click', function(e) {
                    e.stopPropagation();
                    var idx = parseInt(this.dataset.index);
                    if (!isNaN(idx)) {
                        goToLightboxSlide(idx);
                    }
                });
                
                row.appendChild(stack);
            }
        });
        
        return row;
    }
    
    // ===== RENDER BARIS PERTAMA (row: 1) =====
    if (row1Items.length > 0) {
        var row1 = renderRowWithStack(row1Items, false);
        container.appendChild(row1);
    }
    
    // ===== RENDER BARIS KEDUA (row: 2) =====
    if (row2Items.length > 0) {
        var row2 = renderRowWithStack(row2Items, true);
        container.appendChild(row2);
    }
}

// ============================================================
// FUNGSI RENDER LIGHTBOX DOTS - MAKSIMAL 10
// ============================================================
function renderLightboxDots(total) {
    var container = document.getElementById('lightboxDots');
    if (!container) return;
    container.innerHTML = '';
    
    // Batasi maksimal 10 dot
    var maxDots = Math.min(total, 10);
    
    for (var i = 0; i < maxDots; i++) {
        var dot = document.createElement('span');
        dot.className = 'venue-lightbox-dot';
        if (i === 0) dot.classList.add('active');
        
        // Simpan index asli
        dot.dataset.index = i;
        
        dot.addEventListener('click', (function(index) {
            return function() {
                goToLightboxSlide(index);
            };
        })(i));
        container.appendChild(dot);
    }
    
    // Jika total lebih dari 10, tambahkan indikator "+N"
    if (total > 10) {
        var moreIndicator = document.createElement('span');
        moreIndicator.className = 'venue-lightbox-dot-more';
        moreIndicator.textContent = '+' + (total - 10);
        container.appendChild(moreIndicator);
    }
}

function goToLightboxSlide(index) {
    var items = lightboxState.items;
    var total = items.length;
    
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    
    lightboxState.currentIndex = index;
    
    var track = document.getElementById('lightboxTrack');
    if (track) {
        track.style.transform = 'translateX(-' + (index * 100) + '%)';
    }
    
    // Update active state untuk semua thumb (baris 1 dan 2)
    var allThumbs = document.querySelectorAll('.venue-lightbox-thumb, .venue-lightbox-thumb-secondary, .venue-lightbox-thumb-stack, .venue-lightbox-thumb-secondary-stack');
    allThumbs.forEach(function(thumb) {
        var thumbIndex = parseInt(thumb.dataset.index);
        if (thumbIndex === index) {
            thumb.classList.add('active');
            thumb.scrollIntoView({ behavior: 'smooth', 
                                   inline: 'center', 
                                   block: 'nearest' });
        } else {
            thumb.classList.remove('active');
        }
    });
    
    // Update dots - jika index lebih dari 9, active dot terakhir
    var dots = document.querySelectorAll('.venue-lightbox-dot');
    var maxDots = Math.min(total, 10);
    dots.forEach(function(dot, i) {
        if (i === Math.min(index, maxDots - 1)) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    var item = items[index];
    if (item) {
        var titleEl = document.querySelector('.lightbox-title');
        var descEl = document.querySelector('.lightbox-desc');
        if (titleEl) titleEl.textContent = item.title;
        if (descEl) descEl.textContent = item.desc || '';
    }
    
    pauseAllLightboxVideos();
}

function moveLightboxSlide(direction) {
    var newIndex = lightboxState.currentIndex + direction;
    goToLightboxSlide(newIndex);
}

function pauseAllLightboxVideos() {
    var iframes = document.querySelectorAll('#lightboxTrack iframe');
    iframes.forEach(function(iframe) {
        var src = iframe.src;
        if (src.includes('autoplay=1')) {
            iframe.src = src.replace('autoplay=1', 'autoplay=0');
        }
    });
}

function closeVenueLightbox() {
    var lightbox = document.getElementById('venueLightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
    }
    document.body.style.overflow = '';
    lightboxState.isOpen = false;
}

function openVenueLightbox(venue) {
    var items = venue.lightboxItems || [
        { row: 1, 
          type: 'image', 
          title: venue.name, 
          desc: venue.type, 
          src: venue.avatar, 
          caption: venue.name }
    ];
    
    lightboxState.items = items;
    lightboxState.currentIndex = 0;
    lightboxState.isOpen = true;
    
    var titleEl = document.querySelector('.lightbox-title');
    var descEl = document.querySelector('.lightbox-desc');
    if (titleEl) titleEl.textContent = venue.name;
    if (descEl) descEl.textContent = venue.type + ' - ' + venue.location;
    
    renderLightboxSlides(items);
    renderLightboxThumbnails(items);
    renderLightboxDots(items.length);
    
    setTimeout(function() {
        goToLightboxSlide(0);
    }, 50);
    
    var lightbox = document.getElementById('venueLightbox');
    if (lightbox) {
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// ============================================================
// 6. KEYBOARD & TOUCH NAVIGATION
// ============================================================
document.addEventListener('keydown', function(e) {
    if (!lightboxState.isOpen) return;
    
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveLightboxSlide(-1);
    } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveLightboxSlide(1);
    } else if (e.key === 'Escape') {
        closeVenueLightbox();
    }
});

// Touch support
var touchStartX = 0;
var touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    if (!lightboxState.isOpen) return;
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    if (!lightboxState.isOpen) return;
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    var swipeThreshold = 50;
    var diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            moveLightboxSlide(1);
        } else {
            moveLightboxSlide(-1);
        }
    }
}

// ============================================================
// 7. RENDER GALLERY CARDS
// ============================================================
function renderGalleries(venueData) {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;

    var data = venueData || filteredVenues;

    if (data.length === 0) {
        grid.innerHTML = `
            <div class="gallery-empty">
                <i class="fas fa-search"></i>
                <h3>Tidak ada venue yang ditemukan</h3>
                <p>Coba ubah filter pencarian Anda</p>
            </div>
        `;
        updateGalleryCount(0);
        return;
    }

    var html = '';
    data.forEach(function(v) {
        var ratingHtml = '';
        if (v.rating !== null) {
            var fullStars = Math.floor(v.rating);
            var hasHalf = (v.rating % 1) >= 0.5;
            var starStr = '';
            for (var i = 0; i < 5; i++) {
                if (i < fullStars) starStr += '<i class="fas fa-star"></i>';
                else if (i === fullStars && hasHalf) starStr += '<i class="fas fa-star-half-alt"></i>';
                else starStr += '<i class="fas fa-star no-star"></i>';
            }
            ratingHtml = '<span class="rating">' + 
                         starStr + 
                         ' ' + 
                         v.rating + 
                         '</span>';
        } else {
            ratingHtml = '<span class="rating" style="color:#7b6b60; font-weight:400;">—</span>';
        }

        var avatarUrl = v.avatar || '';
        var initials = getInitials(v.name);
        
        var avatarHtml;
        if (avatarUrl) {
            avatarHtml = '<img class="gallery-avatar" src="' + 
                         avatarUrl + 
                         '" alt="' + 
                         v.name + 
                         '" onerror="this.classList.add(\'fallback\'); this.src=\'\'; this.alt=\'' + 
                         initials + '\'; this.textContent=\'' + 
                         initials + 
                         '\';" />';
        } else {
            avatarHtml = '<div class="gallery-avatar fallback">' + 
                         initials + 
                         '</div>';
        }

        var hasVideo = v.lightboxItems && v.lightboxItems.some(function(item) {
            return item.type === 'video';
        });
        var videoBadge = hasVideo ? '<span style="position:absolute;top:10px;right:10px;background:rgba(255,0,0,0.85);color:white;padding:2px 10px;border-radius:20px;font-size:0.65rem;font-weight:600;z-index:2;">▶ Video</span>' : '';

        html += `
            <div class="gallery-card" data-venue='${JSON.stringify(v).replace(/'/g, "&#39;")}'>
                <div style="position:relative;width:100%;display:flex;flex-direction:column;align-items:center;">
                    ${videoBadge}
                    ${avatarHtml}
                </div>
                <div class="gallery-name">${v.name}</div>
                <div class="gallery-type"><i class="fas fa-hotel"></i> ${v.type}</div>
                <div class="gallery-loc"><i class="fas fa-location-dot"></i> ${v.location}</div>
                <div class="gallery-details">
                    <span class="venue-badge"><i class="fas fa-door-open" style="margin-right:4px;"></i>${v.venues} Venues</span>
                    <span class="guest-range"><i class="fas fa-users" style="margin-right:4px;"></i>${v.guest}</span>
                </div>
                <div class="card-footer">
                    ${ratingHtml}
                </div>
            </div>
        `;
    });
    grid.innerHTML = html;
    updateGalleryCount(data.length);
    
    document.querySelectorAll('.gallery-card').forEach(function(card) {
        card.addEventListener('click', function() {
            var venueData = this.dataset.venue;
            if (venueData) {
                try {
                    var venue = JSON.parse(venueData);
                    openVenueLightbox(venue);
                } catch(e) {
                    console.error('Error parsing venue data:', e);
                }
            }
        });
    });
}

// ============================================================
// 8. UPDATE JUMLAH GALLERY
// ============================================================
function updateGalleryCount(count) {
    var countEl = document.getElementById('galleryCount');
    if (countEl) {
        countEl.innerHTML = count + ' <span>results</span>';
    }
}

// ============================================================
// 9. FILTER GALLERIES
// ============================================================
function filterGalleries() {
    var locationSelect = document.getElementById('filterLocation');
    var venueTypeSelect = document.getElementById('filterVenueType');

    if (locationSelect) {
        currentFilter.location = locationSelect.value;
    }
    if (venueTypeSelect) {
        currentFilter.venueType = venueTypeSelect.value;
    }

    filteredVenues = venues.filter(function(v) {
        var match = true;
        
        if (currentFilter.location && currentFilter.location !== 'Semua') {
            match = match && v.location.toLowerCase().includes(currentFilter.location.toLowerCase());
        }
        
        if (currentFilter.venueType && currentFilter.venueType !== 'Semua') {
            match = match && v.type === currentFilter.venueType;
        }
        
        return match;
    });

    if (filteredVenues.length === 0 && venues.length > 0) {
        filteredVenues = [].concat(venues);
    }

    renderGalleries(filteredVenues);

    var btn = document.querySelector('.gallery-btn-find');
    if (btn) {
        btn.style.transform = 'scale(0.95)';
        setTimeout(function() {
            btn.style.transform = '';
        }, 200);
    }

    console.log('🔍 Filter applied:', currentFilter);
    console.log('📊 Filtered venues:', filteredVenues.length);
}

// ============================================================
// 10. VIEW MAP
// ============================================================
function viewVenueMap() {
    var count = filteredVenues.length;
    alert('📍 Menampilkan ' + 
          count + 
          ' venue di peta\n\n' +
          'Fitur ini akan menampilkan lokasi venue pada peta interaktif.');
}

// ============================================================
// 11. INISIALISASI
// ============================================================
function initGalleryVenue() {
    console.log('🚀 Gallery Venue - Initializing...');
    
    filteredVenues = [].concat(venues);
    renderGalleries(filteredVenues);
    
    var btnFind = document.getElementById('btnFind');
    if (btnFind) {
        btnFind.addEventListener('click', filterGalleries);
    }
    
    var viewMap = document.getElementById('btnViewMap');
    if (viewMap) {
        viewMap.addEventListener('click', viewVenueMap);
    }
    
    var selects = document.querySelectorAll('.gallery-filter-item select');
    selects.forEach(function(select) {
        select.addEventListener('change', filterGalleries);
    });
    
    console.log('✅ Gallery Venue - Initialized Successfully');
}

// ============================================================
// 12. LOAD SAAT DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initGalleryVenue, 100);
});

// ============================================================
// 13. EXPOSE FUNGSI KE GLOBAL
// ============================================================
window.filterGalleries = filterGalleries;
window.viewVenueMap = viewVenueMap;
window.openVenueLightbox = openVenueLightbox;
window.closeVenueLightbox = closeVenueLightbox;
window.moveLightboxSlide = moveLightboxSlide;
window.goToLightboxSlide = goToLightboxSlide;

console.log('✅ gallery-venue.js - Fully Loaded');

// ============================================================
// 14. EKSPOR DATA VENUE KE GLOBAL
// ============================================================
if (typeof window !== 'undefined') {
    window.venues = venues;
    window.filteredVenues = filteredVenues;
    window.currentFilter = currentFilter;
    window.lightboxState = lightboxState;
}

console.log('✅ gallery-venue.js - Data venues exported to global scope');