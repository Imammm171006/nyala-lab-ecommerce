package database

import (
	"log"

	"ecommerce-backend/internal/models"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

func SeedData(db *gorm.DB) {
	// 1. Seed Users (Admin & Customer)
	var userCount int64
	db.Model(&models.User{}).Count(&userCount)
	if userCount == 0 {
		hashedPassword, _ := bcrypt.GenerateFromPassword([]byte("password123"), bcrypt.DefaultCost)
		users := []models.User{
			{
				Name:     "Admin nyala.lab",
				Email:    "admin@nyala.lab",
				Password: string(hashedPassword),
				Phone:    "081234567890",
				Address:  "Jalan Arteri, Pondok Indah, Jakarta Selatan, Indonesia",
				Role:     "admin",
			},
			{
				Name:     "Anggota Pelanggan",
				Email:    "user@nyala.lab",
				Password: string(hashedPassword),
				Phone:    "089876543210",
				Address:  "Jalan Margonda, Kota Depok, Jawa Barat, Indonesia",
				Role:     "user",
			},
		}
		db.Create(&users)
		log.Println("Seeder: Berhasil menambahkan pengguna awal (Admin & User)!")
	}

	// 2. Seed Slides
	var slideCount int64
	db.Model(&models.Slide{}).Count(&slideCount)
	if slideCount == 0 {
		slides := []models.Slide{
			{
				Title:    "Laptop Tipis dan Ringan untuk Kuliah & Kerja",
				ImageURL: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&auto=format&fit=crop&q=80",
				LinkURL:  "/products",
				OrderNum: 1,
				IsActive: true,
			},
			{

				Title:    "Audio Jernih untuk Setiap Momen Harianmu",
				ImageURL: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=80",
				LinkURL:  "/products",
				OrderNum: 2,
				IsActive: true,
			},
			{
				Title:    "Smartwatch dengan Layar AMOLED & Sensor Kebugaran",
				ImageURL: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&auto=format&fit=crop&q=80",
				LinkURL:  "/products",
				OrderNum: 3,
				IsActive: true,
			},
		}
		db.Create(&slides)
		log.Println("Seeder: Berhasil menambahkan banner slide Nyala.lab!")
	}

	// 3. Seed Categories
	var categoryCount int64
	db.Model(&models.Category{}).Count(&categoryCount)
	if categoryCount == 0 {
		categories := []models.Category{
			{
				Name:        "Audio & Headphone",
				Slug:        "audio-headphone",
				IconURL:     "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80",
				Description: "Headphone, earphone TWS, dan speaker dengan suara jernih",
			},
			{
				Name:        "Smartwatch & Wearable",
				Slug:        "smartwatch-wearable",
				IconURL:     "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&auto=format&fit=crop&q=80",
				Description: "Jam tangan pintar dan fitness tracker untuk gaya hidup aktif",
			},
			{
				Name:        "Handphone & Tablet",
				Slug:        "handphone-tablet",
				IconURL:     "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&auto=format&fit=crop&q=80",
				Description: "Smartphone dan tablet dengan garansi resmi",
			},
			{
				Name:        "Komputer & Laptop",
				Slug:        "komputer-laptop",
				IconURL:     "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&auto=format&fit=crop&q=80",
				Description: "Laptop kuliah, PC, dan perangkat kerja produktif",
			},
			{
				Name:        "Keyboard & Mouse",
				Slug:        "keyboard-mouse",
				IconURL:     "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&auto=format&fit=crop&q=80",
				Description: "Keyboard mekanikal, mouse nirkabel, dan periferal gaming",
			},
			{
				Name:        "Charger & Powerbank",
				Slug:        "charger-powerbank",
				IconURL:     "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=200&auto=format&fit=crop&q=80",
				Description: "Powerbank, charger fast charging, dan kabel data",
			},
			{
				Name:        "Smart Home & Lampu",
				Slug:        "smart-home-lampu",
				IconURL:     "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200&auto=format&fit=crop&q=80",
				Description: "Lampu pintar dan perangkat rumah yang membuat hidup lebih praktis",
			},
			{
				Name:        "Aksesoris Gadget",
				Slug:        "aksesoris-gadget",
				IconURL:     "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=200&auto=format&fit=crop&q=80",
				Description: "Stand holder, casing, dan pelengkap gadget harian",
			},
		}
		db.Create(&categories)
		log.Println("Seeder: Berhasil menambahkan kategori elektronik!")
	}

	// 4. Seed Products
	var productCount int64
	db.Model(&models.Product{}).Count(&productCount)
	if productCount == 0 {
		var cats []models.Category
		db.Find(&cats)
		cat := map[string]models.Category{}
		for _, c := range cats {
			cat[c.Slug] = c
		}

		products := []models.Product{
			{
				CategoryID:    cat["audio-headphone"].ID,
				Name:          "Earphone Bluetooth TWS Wireless Bass Stereo HiFi Noise Reduction",
				Slug:          "tws-wireless-earphone-bluetooth-stereo",
				Description:   "Earphone Bluetooth True Wireless Stereo (TWS) dengan suara bass bertenaga, latency rendah cocok untuk gaming dan mendengarkan musik, baterai tahan hingga 24 jam dengan case pengisi daya.",
				Price:         199000,
				DiscountPrice: 79000,
				Stock:         120,
				ImageURL:      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
				SoldCount:     1420,
				Rating:        4.9,
				IsFlashSale:   true,
			},
			{
				CategoryID:    cat["keyboard-mouse"].ID,
				Name:          "Keyboard Mekanikal Gaming RGB 60% Blue Switch Portable",
				Slug:          "keyboard-mekanikal-gaming-rgb-60-blue-switch",
				Description:   "Keyboard mekanikal 61 tombol dengan efek lampu RGB dinamis, responsive blue switch dengan sensasi tactile yang mantap untuk mengetik tugas kuliah dan bermain game.",
				Price:         350000,
				DiscountPrice: 235000,
				Stock:         45,
				ImageURL:      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
				SoldCount:     856,
				Rating:        4.8,
				IsFlashSale:   true,
			},
			{
				CategoryID:    cat["charger-powerbank"].ID,
				Name:          "Powerbank 20000mAh Fast Charging 22.5W Dual Output LED Indicator",
				Slug:          "powerbank-20000mah-fast-charging-dual-output",
				Description:   "Powerbank kapasitas besar 20.000 mAh dengan teknologi pengisian cepat QC 3.0 & PD 20W. Aman dibawa ke dalam kabin pesawat, proteksi ganda terhadap korsleting.",
				Price:         275000,
				DiscountPrice: 145000,
				Stock:         80,
				ImageURL:      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&auto=format&fit=crop&q=80",
				SoldCount:     3200,
				Rating:        4.9,
				IsFlashSale:   true,
			},
			{
				CategoryID:    cat["keyboard-mouse"].ID,
				Name:          "Mouse Wireless Silent Click Ergonomis 2.4GHz + Bluetooth Rechargeable",
				Slug:          "mouse-wireless-silent-click-ergonomis",
				Description:   "Mouse wireless tanpa suara klik (silent click), nyaman di genggaman tangan, baterai bisa diisi ulang tanpa perlu ganti baterai, jangkauan nirkabel hingga 10 meter.",
				Price:         120000,
				DiscountPrice: 65000,
				Stock:         200,
				ImageURL:      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80",
				SoldCount:     4510,
				Rating:        4.8,
				IsFlashSale:   true,
			},
			{

				CategoryID:    cat["audio-headphone"].ID,
				Name:          "Headphone Over-Ear Wireless Bluetooth 5.3 Active Noise Cancelling",
				Slug:          "headphone-over-ear-wireless-noise-cancelling",
				Description:   "Headphone over-ear nirkabel dengan Active Noise Cancelling, bantalan telinga empuk, dan daya tahan baterai hingga 40 jam. Cocok untuk bekerja, belajar, dan perjalanan jauh.",
				Price:         650000,
				DiscountPrice: 399000,
				Stock:         60,
				ImageURL:      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
				SoldCount:     2100,
				Rating:        4.8,
				IsFlashSale:   false,
			},
			{
				CategoryID:    cat["smartwatch-wearable"].ID,
				Name:          "Smart Watch Waterproof IP68 Monitor Detak Jantung Olahraga Fitness Tracker",
				Slug:          "smart-watch-waterproof-ip68-fitness-tracker",
				Description:   "Jam tangan pintar multifungsi dengan layar sentuh HD, pelacak denyut jantung 24 jam, pengukur kalori olahraga, notifikasi pesan WhatsApp dan telepon masuk.",
				Price:         380000,
				DiscountPrice: 189000,
				Stock:         50,
				ImageURL:      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
				SoldCount:     980,
				Rating:        4.7,
				IsFlashSale:   false,
			},
			{
				CategoryID:    cat["komputer-laptop"].ID,
				Name:          "Laptop Ultrabook 14 Inch Ryzen 5 RAM 16GB SSD 512GB Layar IPS",
				Slug:          "laptop-ultrabook-14-inch-ryzen-5-16gb-512gb",
				Description:   "Laptop tipis dengan bodi ringan, layar IPS 14 inci yang tajam, performa kencang untuk kuliah, kerja, dan editing ringan. Baterai tahan seharian dan pengisian cepat.",
				Price:         8999000,
				DiscountPrice: 7499000,
				Stock:         25,
				ImageURL:      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80",
				SoldCount:     340,
				Rating:        4.9,
				IsFlashSale:   false,
			},
			{
				CategoryID:    cat["handphone-tablet"].ID,
				Name:          "Smartphone 5G 8/256GB Layar AMOLED 120Hz Kamera 50MP Fast Charging",
				Slug:          "smartphone-5g-8-256gb-amoled-120hz",
				Description:   "Smartphone 5G dengan layar AMOLED 120Hz yang mulus, kamera utama 50MP, memori besar, dan pengisian cepat 67W. Garansi resmi satu tahun.",
				Price:         3999000,
				DiscountPrice: 3399000,
				Stock:         40,
				ImageURL:      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
				SoldCount:     760,
				Rating:        4.8,
				IsFlashSale:   false,
			},
			{
				CategoryID:    cat["smart-home-lampu"].ID,
				Name:          "Lampu Meja Belajar LED Eye-Care Lipat Dimmer 3 Mode Warna USB Rechargeable",
				Slug:          "lampu-meja-belajar-led-eye-care-lipat-dimmer",
				Description:   "Lampu belajar pelindung mata bebas radiasi cahaya biru, 3 mode temperatur warna (warm white, natural, cool daylight) dengan baterai tanam tahan lama untuk belajar malam.",
				Price:         130000,
				DiscountPrice: 62000,
				Stock:         110,
				ImageURL:      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
				SoldCount:     2450,
				Rating:        4.8,
				IsFlashSale:   true,
			},
			{
				CategoryID:    cat["aksesoris-gadget"].ID,
				Name:          "Stand Holder HP Meja Bahan Aluminium Kokoh Bisa Diatur Ketinggian & Sudut",
				Slug:          "stand-holder-hp-meja-aluminium-kokoh",
				Description:   "Dudukan smartphone dan tablet bahan alloy metal premium dengan bantalan karet anti-slip. Sudut kemiringan dan tinggi dapat disesuaikan untuk zoom meeting atau nonton video.",
				Price:         75000,
				DiscountPrice: 35000,
				Stock:         230,
				ImageURL:      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=600&auto=format&fit=crop&q=80",
				SoldCount:     6100,
				Rating:        4.9,
				IsFlashSale:   false,
			},
			{
				CategoryID:    cat["audio-headphone"].ID,
				Name:          "Speaker Bluetooth Portable Waterproof Bass Kuat Baterai 12 Jam",
				Slug:          "speaker-bluetooth-portable-waterproof-bass",
				Description:   "Speaker portable tahan air dengan bass mendalam dan suara 360 derajat. Baterai tahan hingga 12 jam, ringkas dibawa ke mana saja.",
				Price:         320000,
				DiscountPrice: 189000,
				Stock:         90,
				ImageURL:      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&auto=format&fit=crop&q=80",
				SoldCount:     1530,
				Rating:        4.7,
				IsFlashSale:   false,
			},
		}
		db.Create(&products)
		log.Println("Seeder: Berhasil menambahkan produk-produk Shopee!")
	}
}
