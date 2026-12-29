---
template: blog-post
title: "Two Rides, Two Poems, Two Postcards"
slug: two-rides-two-poems-two-postcards
date: 2026-12-29
pubDate: 2026-12-29
draft: false
heroImage: ../../assets/two-rides-two-poems-two-postcards/hero.webp
heroImageAlt: "Two illustrated postcards side by side: \"Về quê giữa Sài Gòn\", a map of my 40 km Saigon ride past Chợ Bình Tây, Lê Hồng Phong High School, Cư xá Đô Thành and Tân Định, and \"Một ngày Tây Ninh\", my ride from An Sương to Tân Ninh, grilled beef at Bò Tơ Nón Lá, a run in Xuân Hồng Park and Mira running into my arms after school."
description: "On my staycation I rode 40 km through my childhood in Saigon and 180 km to Tây Ninh. Each evening, the ride became a Vietnamese poem and an illustrated postcard. Both poems and postcards are here."
tags: ["Life", "Family", "Fatherhood", "AI", "Reflection"]
---

<style>
  /* Vietnamese subset of the site's Playfair Display, so the poems keep their diacritics in the serif face. */
  @font-face {
    font-family: 'Playfair Display';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('/fonts/playfair-display-vietnamese-400-normal.woff2') format('woff2');
    unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB;
  }
  @font-face {
    font-family: 'Playfair Display';
    font-style: italic;
    font-weight: 400;
    font-display: swap;
    src: url('/fonts/playfair-display-vietnamese-400-italic.woff2') format('woff2');
    unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB;
  }
  .poem {
    max-width: 34rem;
    margin: 2.5rem auto;
    padding: 1.75rem 0.75rem 1.5rem;
    text-align: center;
    background: #fbf6ea;
    border: 1px solid #eadfc6;
    border-radius: 18px;
    box-shadow: 0 1px 2px rgb(15 23 42 / 0.04);
  }
  .poem .poem-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.3;
    color: #1e3a5f;
    margin: 0;
  }
  .poem .poem-date {
    font-family: 'Playfair Display', Georgia, serif;
    font-style: italic;
    font-size: 0.95rem;
    color: #78716c;
    margin: 0.35rem 0 0;
  }
  .poem .poem-stanza {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1rem;
    line-height: 1.9;
    color: #292524;
    margin: 1.35rem 0 0;
  }
  .postcard { margin: 2rem auto 0.6rem; }
  .postcard img { width: 100%; height: auto; display: block; margin: 0 !important; border-radius: 16px; box-shadow: 0 8px 24px rgb(15 23 42 / 0.12); }
  .photo-collage { margin: 2.5rem auto 2.5rem; padding: 0; }
  .photo-collage img { width: 100%; height: auto; display: block; margin: 0 !important; border-radius: 0; box-shadow: none; }
  .photo-collage figcaption { margin-top: 0.65rem; text-align: center; font-size: 0.95rem; font-style: italic; line-height: 1.5; }
  /* Phones: let the poem card use the article's side padding so no verse line wraps. */
  @media (max-width: 719px) {
    .poem { margin-left: -1.5rem; margin-right: -1.5rem; padding-left: 0.5rem; padding-right: 0.5rem; }
    .postcard, .photo-collage { margin-left: -1rem; margin-right: -1rem; }
  }
  @media (min-width: 720px) {
    .postcard, .photo-collage { max-width: 560px; }
    .poem { padding: 2.5rem 2.5rem 2.25rem; }
    .poem .poem-stanza { font-size: 1.25rem; }
  }
  .dark .poem { background: #1c1917; border-color: #44403c; }
  .dark .poem .poem-title { color: #f5e6c8; }
  .dark .poem .poem-stanza { color: #e7e5e4; }
  .dark .poem .poem-date { color: #a8a29e; }
</style>

On my staycation, I went exploring Ho Chi Minh City to find myself as a kid. I wanted to connect with the little boy I used to be.

What brought tears to my eyes was that I still live in Ho Chi Minh City, just in a different part of the city. I'm busy with work and childcare, so I rarely go to the places that were once the world to me: where I was born, where my dad was born, and where my mom was born. They're all in the same city, a few kilometers away.

For other people, their hometown is far, far away, so it makes sense that they don't visit it much. My hometown is right there, but I still rarely go. It breaks my heart.

On December 28 and 29, I took two rides I want to keep. Gemini helped me plan both. I went out and lived them. Then I came home with my stories, my photos and the route on my phone, and ChatGPT and I turned each day into a Vietnamese poem and an illustrated postcard. That helped me end both days on a high note.

ChatGPT and Gemini are my workhorses for writing code, while Grok Bot is my writer and referee, helping me strike the right balance between too much detail and too little.

## December 28: Về quê giữa Sài Gòn

That morning I ran 8 km. In the afternoon I took my red Rebel on a 40 km ride through my childhood. I stopped for dumplings in Chợ Lớn, near Bình Tây Market, then rode to my old high school, Lê Hồng Phong. From there I went to Cư xá Đô Thành, where my father's family lived, and to Tân Định, my mother's old neighborhood, with its pink church.

<div class="not-prose postcard">
  <img src="/blog-media/two-rides-two-poems-two-postcards/saigon-postcard.webp" alt="Illustrated postcard titled \"Về quê giữa Sài Gòn\", with the line \"Sáng chạy bộ 8 km, Chiều đi mô tô 40 km\". A purple route loops across a Saigon map from a house marked \"Nhà\", past drawings of the dumplings at Sủi cảo 162, Chợ Bình Tây, the gate of THPT chuyên Lê Hồng Phong, Cư xá Đô Thành, Nhà thờ Tân Định and Chợ Tân Định, with me on my red motorcycle in the corner." width="1122" height="1402" loading="lazy" decoding="async" />
</div>

*The postcard of my Saigon ride, December 28.*

<div class="not-prose poem" lang="vi">
  <p class="poem-title" lang="vi">Về quê giữa Sài Gòn</p>
  <p class="poem-date" lang="vi">Sài Gòn, 28 tháng 12 năm 2026</p>
    <p class="poem-stanza">Sáng chạy tám cây cho khỏe người,<br />
      Chiều thêm bốn chục, chạy cho vui.<br />
      Con xe đỏ rực bon bon phố,<br />
      Một chuyến về quê chẳng ngược xuôi.</p>
    <p class="poem-stanza">Chợ Lớn dừng chân ăn sủi cảo,<br />
      Bình Tây mái ngói nhuốm màu xưa.<br />
      Giữa dòng xe cộ người mua bán,<br />
      Chợt thấy lòng mình cũng trẻ chưa!</p>
    <p class="poem-stanza">Ghé lại trường xưa Lê Hồng Phong,<br />
      Mái ngói hàng cây vẫn một lòng.<br />
      Ngày ấy chỉ mong mau hết tiết,<br />
      Giờ đứng ngoài trường lại ngóng trông.</p>
    <p class="poem-stanza">Cư xá Đô Thành, quê bên nội,<br />
      Cổng cũ còn đây, người lớn rồi.<br />
      Ngày xưa theo bố đi qua ngõ,<br />
      Nay mình làm bố, cũng hai con.</p>
    <p class="poem-stanza">Tân Định nhà thờ khoác áo hồng,<br />
      Quê ngoại chiều nay phố vẫn đông.<br />
      Thuở bé cứ mong mau khôn lớn,<br />
      Lớn rồi lại nhớ thuở còn thơ.</p>
    <p class="poem-stanza">Mai này Mira cùng Mino,<br />
      Hỏi rằng: “Quê bố ở tận đâu?”<br />
      Bố cười, chỉ một vòng thành phố,<br />
      Quê nội, quê ngoại sát bên nhau.</p>
    <p class="poem-stanza">Bốn chục cây đường, một buổi chiều,<br />
      Đi qua bao kỷ niệm thân yêu.<br />
      Người ta du lịch tìm miền đất lạ,<br />
      Mình đi tìm lại mình ngày xưa.</p>
</div>

For readers who don't speak Vietnamese: I went looking for two old family neighborhoods and found myself at two different ages. Back then, I couldn't wait for class to end. Now I stand outside the school gates, wishing I could go back. I used to follow my dad down that alley. Now I'm a dad of two. Some people travel to find a place they've never seen. I rode around town to find the kid I used to be.

My mom read the poem and absolutely loved it.

I made one small family edit. In the first draft, a future Mira and Mino would ask about "quê mình" (our hometown). I changed their question to "quê bố" (Dad's hometown), because my mom grew up in Tân Định, while their mom, Xuyến, is from Lâm Hà. The draft also said the two sides of my family were separated by bridges. In real life, it was a single street, Điện Biên Phủ. Only someone who lived those memories would catch that.

<figure class="not-prose photo-collage">
  <img src="/blog-media/two-rides-two-poems-two-postcards/saigon-2026-12-28-collage.webp" alt="Six photos from my day in Saigon: my morning run, Chợ Bình Tây with my red Rebel, Lê Hồng Phong High School, Cư xá Đô Thành, Chợ Tân Định and the pink Tân Định church." width="1600" height="2641" loading="lazy" decoding="async" />
  <figcaption>My own photos from a day spent out in the city, instead of sitting at home chatting with AI.</figcaption>
</figure>

## December 29: Một ngày Tây Ninh

This morning I [built a 3D game for Mira](/blog/mira-3d-game-with-gemini-neon/). Then I took my Honda Rebel 500 on a 180 km round trip to Tây Ninh.

The grilled beef at Bò Tơ Nón Lá was excellent, and the dipping sauces and fresh herbs made me want to go back. The roads were surprisingly beautiful, and so were the colorful Cao Đài temples.

<figure class="not-prose photo-collage">
  <img src="/blog-media/two-rides-two-poems-two-postcards/tay-ninh-2026-12-29-collage.webp" alt="Six photos from my day in Tây Ninh: me with my red Honda Rebel 500, grilled beef at Bò Tơ Nón Lá, the thatched restaurant, a Cao Đài temple and my run at Xuân Hồng Park." width="1600" height="2861" loading="lazy" decoding="async" />
  <figcaption>More real moments from Tây Ninh, before I rode home to pick up Mira.</figcaption>
</figure>

I drank fresh coconut water and ran 4 km around Xuân Hồng Park. Then I headed straight home to pick Mira up from school.

<div class="not-prose postcard">
  <img src="/blog-media/two-rides-two-poems-two-postcards/tayninh-postcard.webp" alt="Illustrated postcard titled \"Một ngày Tây Ninh\", dated 29.12.2026, with \"Mô tô 180 km\" and \"Chạy bộ 4 km\". A purple route runs from An Sương to Tân Ninh across green countryside, surrounded by a Cao Đài temple, the thatched hut and tabletop grill at Bò Tơ Nón Lá, a coconut, my red Rebel with my face in the mirror, me running, and Mira in a yellow dress running into my arms at the school gate." width="1122" height="1402" loading="lazy" decoding="async" />
</div>

*The postcard of my Tây Ninh day, December 29. Look closely at the Rebel's mirror.*

In the morning I built a world for my daughter. In the afternoon I rode out to see a little more of mine. After my run, I barely had time to dry off before heading back for school pickup, and that became the last two lines.

<div class="not-prose poem" lang="vi">
  <p class="poem-title" lang="vi">Một ngày Tây Ninh</p>
    <p class="poem-stanza">Sáng xây thế giới cho con gái,<br />
      Trưa cưỡi xe đi ngắm đất trời.<br />
      Nón Lá thơm lừng, bò bén lửa,<br />
      Xuân Hồng rợp bóng, bước chân vui.</p>
    <p class="poem-stanza">Mồ hôi chưa ráo, chiều đã tới,<br />
      Lại vội quay về đón Mira.<br />
      Đi cả một ngày tìm thế giới,<br />
      Thế giới tan trường, chạy đến ba. ❤️</p>
</div>

*I spent the whole day looking for the world.*
*When school let out, the world came running to me.*
