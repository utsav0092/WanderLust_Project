const sampleListings = [
    {
        title: "Cozy Beachfront Cottage",
        des: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
        img: {
            url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage1",
        },
        price: 1500,
        location: "Malibu",
        country: "United States",
        category: "Beach",
        geometry: {
            type: "Point",
            coordinates: [-118.6811, 34.0195]
        }
    },
    {
        title: "Modern Loft in Downtown",
        des: "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
        img: {
            url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage2",
        },
        price: 1200,
        location: "New York City",
        country: "United States",
        category: "City",
        geometry: {
            type: "Point",
            coordinates: [-74.0060, 40.7128]
        }
    },
    {
        title: "Mountain Retreat",
        des: "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
        img: {
            url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage3",
        },
        price: 1000,
        location: "Aspen",
        country: "United States",
        category: "Mountain",
        geometry: {
            type: "Point",
            coordinates: [-106.8175, 39.1911]
        }
    },
    {
        title: "Historic Villa in Tuscany",
        des: "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
        img: {
            url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage4",
        },
        price: 2500,
        location: "Florence",
        country: "Italy",
        category: "Countryside",
        geometry: {
            type: "Point",
            coordinates: [11.2558, 43.7696]
        }
    },
    {
        title: "Secluded Treehouse Getaway",
        des: "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
        img: {
            url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage5",
        },
        price: 800,
        location: "Portland",
        country: "United States",
        category: "Forest",
        geometry: {
            type: "Point",
            coordinates: [-122.6762, 45.5152]
        }
    },
    {
        title: "Beachfront Paradise",
        des: "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
        img: {
            url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage6",
        },
        price: 2000,
        location: "Cancun",
        country: "Mexico",
        category: "Beach",
        geometry: {
            type: "Point",
            coordinates: [-86.8515, 21.1619]
        }
    },
    {
        title: "Rustic Cabin by the Lake",
        des: "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
        img: {
            url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage7",
        },
        price: 900,
        location: "Lake Tahoe",
        country: "United States",
        category: "Countryside",
        geometry: {
            type: "Point",
            coordinates: [-120.0681, 39.0968]
        }
    },
    {
        title: "Luxury Penthouse with City Views",
        des: "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
        img: {
            url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage8",
        },
        price: 3500,
        location: "Los Angeles",
        country: "United States",
        category: "City",
        geometry: {
            type: "Point",
            coordinates: [-118.2437, 34.0522]
        }
    },
    {
        title: "Ski-In/Ski-Out Chalet",
        des: "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
        img: {
            url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage9",
        },
        price: 3000,
        location: "Verbier",
        country: "Switzerland",
        category: "Mountain",
        geometry: {
            type: "Point",
            coordinates: [7.2283, 46.0947]
        }
    },
    {
        title: "Safari Lodge in the Serengeti",
        des: "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
        img: {
            url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage10",
        },
        price: 4000,
        location: "Serengeti National Park",
        country: "Tanzania",
        category: "Desert",
        geometry: {
            type: "Point",
            coordinates: [34.8888, -2.3333]
        }
    },
    {
        title: "Historic Canal House",
        des: "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
        img: {
            url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage11",
        },
        price: 1800,
        location: "Amsterdam",
        country: "Netherlands",
        category: "City",
        geometry: {
            type: "Point",
            coordinates: [4.8952, 52.3676]
        }
    },
    {
        title: "Private Island Retreat",
        des: "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
        img: {
            url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage12",
        },
        price: 10000,
        location: "Fiji",
        country: "Fiji",
        category: "Island",
        geometry: {
            type: "Point",
            coordinates: [178.0652, -18.3193]
        }
    },
    {
        title: "Charming Cottage in the Cotswolds",
        des: "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
        img: {
            url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage13",
        },
        price: 1200,
        location: "Cotswolds",
        country: "United Kingdom",
        category: "Countryside",
        geometry: {
            type: "Point",
            coordinates: [-1.8019, 51.9454]
        }
    },
    {
        title: "Historic Brownstone in Boston",
        des: "Step back in time in this elegant historic brownstone located in the heart of Boston.",
        img: {
            url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage14",
        },
        price: 2200,
        location: "Boston",
        country: "United States",
        category: "City",
        geometry: {
            type: "Point",
            coordinates: [-71.0589, 42.3601]
        }
    },
    {
        title: "Beachfront Bungalow in Bali",
        des: "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
        img: {
            url: "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage15",
        },
        price: 1800,
        location: "Bali",
        country: "Indonesia",
        category: "Beach",
        geometry: {
            type: "Point",
            coordinates: [115.1889, -8.6500]
        }
    },
    {
        title: "Mountain View Cabin in Banff",
        des: "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
        img: {
            url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage16",
        },
        price: 1500,
        location: "Banff",
        country: "Canada",
        category: "Mountain",
        geometry: {
            type: "Point",
            coordinates: [-115.5708, 51.1788]
        }
    },
    {
        title: "Art Deco Apartment in Miami",
        des: "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
        img: {
            url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage17",
        },
        price: 1600,
        location: "Miami",
        country: "United States",
        category: "City",
        geometry: {
            type: "Point",
            coordinates: [-80.1918, 25.7617]
        }
    },
    {
        title: "Tropical Villa in Phuket",
        des: "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
        img: {
            url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage18",
        },
        price: 3000,
        location: "Phuket",
        country: "Thailand",
        category: "Beach",
        geometry: {
            type: "Point",
            coordinates: [98.3923, 7.8804]
        }
    },
    {
        title: "Historic Castle in Scotland",
        des: "Live like royalty in this historic castle in the Scottish Highlands. Explore the rugged beauty of the area.",
        img: {
            url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage19",
        },
        price: 4000,
        location: "Scottish Highlands",
        country: "United Kingdom",
        category: "Countryside",
        geometry: {
            type: "Point",
            coordinates: [-4.4085, 57.2863]
        }
    },
    {
        title: "Desert Oasis in Dubai",
        des: "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
        img: {
            url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage20",
        },
        price: 5000,
        location: "Dubai",
        country: "United Arab Emirates",
        category: "Desert",
        geometry: {
            type: "Point",
            coordinates: [55.2708, 25.2048]
        }
    },
    {
        title: "Rustic Log Cabin in Montana",
        des: "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
        img: {
            url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage21",
        },
        price: 1100,
        location: "Montana",
        country: "United States",
        category: "Countryside",
        geometry: {
            type: "Point",
            coordinates: [-109.6333, 47.0527]
        }
    },
    {
        title: "Beachfront Villa in Greece",
        des: "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
        img: {
            url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage22",
        },
        price: 2500,
        location: "Mykonos",
        country: "Greece",
        category: "Island",
        geometry: {
            type: "Point",
            coordinates: [25.3269, 37.4467]
        }
    },
    {
        title: "Eco-Friendly Treehouse Retreat",
        des: "Stay in an eco-friendly treehouse nestled in the forest. It's the perfect escape for nature lovers.",
        img: {
            url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage23",
        },
        price: 750,
        location: "Costa Rica",
        country: "Costa Rica",
        category: "Forest",
        geometry: {
            type: "Point",
            coordinates: [-83.7534, 9.7489]
        }
    },
    {
        title: "Historic Cottage in Charleston",
        des: "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
        img: {
            url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage24",
        },
        price: 1600,
        location: "Charleston",
        country: "United States",
        category: "City",
        geometry: {
            type: "Point",
            coordinates: [-79.9311, 32.7765]
        }
    },
    {
        title: "Modern Apartment in Tokyo",
        des: "Explore the vibrant city of Tokyo from this modern and centrally located apartment.",
        img: {
            url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage25",
        },
        price: 2000,
        location: "Tokyo",
        country: "Japan",
        category: "City",
        geometry: {
            type: "Point",
            coordinates: [139.6917, 35.6895]
        }
    },
    {
        title: "Lakefront Cabin in New Hampshire",
        des: "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
        img: {
            url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage26",
        },
        price: 1200,
        location: "New Hampshire",
        country: "United States",
        category: "Countryside",
        geometry: {
            type: "Point",
            coordinates: [-71.6313, 43.4525]
        }
    },
    {
        title: "Luxury Villa in the Maldives",
        des: "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
        img: {
            url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage27",
        },
        price: 6000,
        location: "Maldives",
        country: "Maldives",
        category: "Island",
        geometry: {
            type: "Point",
            coordinates: [73.5080, 3.8480]
        }
    },
    {
        title: "Ski Chalet in Aspen",
        des: "Hit the slopes in style with this luxurious ski chalet in the world-famous Aspen ski resort.",
        img: {
            url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage28",
        },
        price: 4000,
        location: "Aspen",
        country: "United States",
        category: "Mountain",
        geometry: {
            type: "Point",
            coordinates: [-106.8175, 39.1911]
        }
    },
    {
        title: "Secluded Beach House in Costa Rica",
        des: "Escape to a secluded beach house on the Pacific coast of Costa Rica. Surf, relax, and unwind.",
        img: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
            filename: "listingimage29",
        },
        price: 1800,
        location: "Costa Rica",
        country: "Costa Rica",
        category: "Beach",
        geometry: {
            type: "Point",
            coordinates: [-83.7534, 9.7489]
        }
    },
];

module.exports = { data: sampleListings };