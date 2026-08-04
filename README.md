# 🚀 GSAP Master Laboratory 
DEMO : https://mesutyilmazjs.github.io/timeline_siteler/

Bu proje, modern web tasarımında kullanılan en popüler ve etkileyici animasyon tekniklerini öğrenmek, test etmek ve canlı olarak düzenlemek için tasarlanmış kapsamlı bir **GSAP Laboratuvarı**'dır.

## 📁 Dosya Yapısı
- **index.html**: Tüm görsel bölümlerin yer aldığı ana yapı.
- **main.js**: Animasyonların ve canlı güncelleme sisteminin beyni.
- **editor/**: Canlı ayar panelinin (v6.0) yer aldığı harici modül.
- **style.css & new_styles.css**: Temel ve ileri seviye görsel tasarımlar.

---

## 🛠️ Mevcut Özellikler ve Animasyon Blokları

### 1. Yatay Scroll (Horizontal Journey)
Dikey kaydırma hareketini pürüzsüz bir yatay harekete dönüştürür. `pin: true` mantığını anlamak için temel bölümdür.

### 2. Skew & Parallax (Hıza Duyarlı Efektler)
Kaydırma hızına bağlı olarak kartların yamulmasını (skew) ve arka plan resimlerinin derinlik (parallax) kazanmasını sağlar.

### 3. Z-Axis Journey (Derinlik/Zoom)
Kullanıcıyı bir görselin derinliklerine doğru (Z ekseninde) bir yolculuğa çıkarır.

### 4. Stacking Layers (Katmanlı Geçişler)
Kartların birbiri üzerine binerek (yığılarak) geçtiği, Apple tarzı modern bir geçiş efektidir.

### 5. Typography Focus (Tipografik Parallaks)
Dev metinlerin kaydırma sırasında zıt yönlere hareket ederek derinlik algısı yarattığı bölümdür.

### 6. Clip-Path Reveal (Maskeleme)
Bir görselin daire formundaki bir maske içinden büyüyerek tüm ekranı kaplamasıdır.

### 7. Text Stagger (Harf Bazlı Animasyon)
Kelimelerin harflerine bölünerek sırayla ve farklı gecikmelerle ekrana gelmesidir.

### 8. Infinite Loop (Sonsuz Marquee)
Scroll'dan bağımsız, sürekli akan bilgi şeritleridir.

### 9. SVG Path Drawing (Çizgi Çizme)
Kaydırdıkça bir imzanın veya yolun kendi kendine çizilmesi efektidir.

---

## 🎮 Canlı Editör Kullanımı
Sağ üstteki panelden şu sekmeleri kullanarak ayarları değiştirebilirsiniz:
- **Scroll:** Genel hassasiyet ve yatay kart ayarları.
- **Zoom/Skew:** Derinlik ve yamulma şiddeti.
- **Stack/Typo:** Katman geçişleri ve metin hızları.
- **Advanced:** Reveal boyutu, harf gecikmeleri ve döngü hızı.
- **Renkler:** Her bölümün arkaplan rengini canlı olarak değiştirme.

> **Not:** Değişiklikleri yaptıktan sonra **"Tümünü Uygula"** butonuna basarak sistemi güncelleyebilirsiniz.

---
*Bu proje GSAP, ScrollTrigger ve Lenis kütüphaneleri kullanılarak geliştirilmiştir.*
