-Đây là một trang web chơi cờ được xây dựng bằng "react"  với 5 loại cờ khác nhau. cờ được xây dựng với Người chơi và Bot AI 
-Chạy code với lệnh "npm start" và chơi cờ theo tuỳ chọn
--HƯỚNG DẪN CHƠI TỪNG LOẠI CỜ--

    Tính năng (Cờ Đam)
- 🎮 Người chơi vs AI
- ♻ Undo / Redo từng nước đi
- 🔁 Ăn liên hoàn đúng luật
- 👑 Phong vua khi đến hàng cuối
- 🧠 AI tự động đánh khi đến lượt
- 🏁 Tự động nhận diện thắng / thua
- ⚡ Giao diện đơn giản, dễ chơi
--🧩 Luật chơi Cờ Đam
1️⃣ Bàn cờ & quân cờ
- Bàn cờ gồm **8×8 ô**
- Chỉ các **ô màu sẫm** mới được sử dụng
- Mỗi bên có **12 quân**
- Đen (B): Người chơi
- Trắng (W): AI
2️⃣ Cách di chuyển quân thường
- Mỗi lượt, người chơi được đi **1 quân**
- Quân thường:
  - Đi **chéo 1 ô** về phía trước
  - Không được đi lùi
- Không được đi vào ô đã có quân
3️⃣ Luật ăn quân
- Nếu có quân đối phương nằm **chéo cạnh** và ô phía sau **trống**  
  → Có thể **nhảy qua để ăn**
- Khi ăn:
  - Quân bị ăn sẽ bị loại khỏi bàn cờ
- ⚠️ Nếu sau khi ăn vẫn còn nước ăn tiếp  
  → **BẮT BUỘC ăn tiếp trong cùng lượt**
4️⃣ Phong vua (👑)
- Khi quân:
  - **Đen** đi tới hàng trên cùng
  - **Trắng** đi tới hàng dưới cùng  
→ Quân đó được phong **Vua**
Đặc quyền của Vua:
- Đi chéo **cả tiến lẫn lùi**
- Ăn quân theo mọi hướng chéo
5️⃣ Điều kiện thắng / thua
Bạn **thắng** nếu:
- AI không còn quân
- HOẶC AI không còn nước đi hợp lệ
AI **thắng** nếu:
- Bạn không còn quân
- HOẶC bạn không còn nước đi hợp lệ

    Tính năng "Cờ Vua"
- ♟️ Bàn cờ 8×8 chuẩn quốc tế
- 👤 Người chơi vs AI / 2 người chơi
- ♻ Undo / Redo nước đi
- 👑 Phong Hậu
- ♜ Nhập thành (Castling)
- 🎯 Bắt tốt qua đường (En Passant)
- ⚠️ Chiếu, chiếu hết
- 🏁 Tự động xác định thắng / thua / hòa
🧩 Luật chơi Cờ Vua
1️⃣ Bàn cờ & quân cờ
- Bàn cờ gồm **8 hàng × 8 cột**
- Mỗi bên có **16 quân**:
  - 1 Vua (King)
  - 1 Hậu (Queen)
  - 2 Xe (Rook)
  - 2 Mã (Knight)
  - 2 Tượng (Bishop)
  - 8 Tốt (Pawn)

| Ký hiệu | Quân |
|-------|------|
| ♔ ♚ | Vua |
| ♕ ♛ | Hậu |
| ♖ ♜ | Xe |
| ♗ ♝ | Tượng |
| ♘ ♞ | Mã |
| ♙ ♟ | Tốt |
2️⃣ Cách di chuyển các quân
- ♙ Tốt (Pawn)
- Đi thẳng 1 ô
- Nước đầu có thể đi 2 ô
- Ăn chéo 1 ô
- Phong Hậu khi tới hàng cuối
- ♖ Xe (Rook)
- Đi ngang hoặc dọc
- Không giới hạn số ô
- ♗ Tượng (Bishop)
- Đi chéo
- Không giới hạn số ô
- ♘ Mã (Knight)
- Đi hình chữ **L**
- Có thể nhảy qua quân khác
- ♕ Hậu (Queen)
- Kết hợp Xe + Tượng
- Quân mạnh nhất
- ♔ Vua (King)
- Đi 1 ô mỗi lượt
- Không được đi vào ô bị chiếu
3️⃣ Các luật đặc biệt
👑 Phong Hậu
- Khi Tốt đến hàng cuối → được đổi thành:
- Hậu / Xe / Tượng / Mã
- ♜ Nhập thành (Castling)
- Vua và Xe chưa di chuyển
- Không có quân ở giữa
- Vua không bị chiếu, không đi qua ô bị chiếu
- Bắt Tốt Qua Đường (En Passant)
- Áp dụng ngay sau khi Tốt đối phương đi 2 ô
4️⃣ Chiếu & Chiếu hết
- Chiếu: Vua bị quân đối phương đe dọa
- Chiếu hết: Không có nước đi hợp lệ để thoát chiếu → thua
5️⃣ Điều kiện kết thúc ván
Ván cờ kết thúc khi:
- ♚ Chiếu hết
- 🤝 Hòa cờ (stalemate)
- 🔁 Lặp 3 lần

    Tính năng "Cờ Vây"
- ⚫⚪ Người chơi vs AI
- ♟️ Bàn cờ linh hoạt (ví dụ: 19×19 / 20×20)
- ♻ Undo / Redo nước đi
- 🤖 AI tự động đánh khi đến lượt
- ⏳ Hiệu ứng AI “suy nghĩ”
- ♻ New Game khởi tạo ván mới
- ⚡ Giao diện đơn giản, dễ sử dụng
## 🧩 Giới thiệu Cờ Vây
Cờ Vây là trò chơi chiến thuật cổ xưa có nguồn gốc từ Trung Quốc, với mục tiêu **chiếm nhiều lãnh thổ hơn đối phương** bằng cách đặt các quân cờ trên bàn cờ.
- ⚫ **Đen** đi trước
- ⚪ **Trắng** đi sau
## 🗺️ Bàn cờ
- Bàn cờ gồm **N × N giao điểm**
- Quân cờ được đặt **trên giao điểm**, không phải trong ô
- Mỗi giao điểm chỉ được đặt **1 quân**
## ♟️ Luật chơi cơ bản
### 1️⃣ Cách đặt quân
- Mỗi lượt, người chơi đặt **1 quân** vào giao điểm trống
- Không được đặt vào giao điểm đã có quân
### 2️⃣ Khí (Liberty)
- **Khí** là các giao điểm trống liền kề (trên – dưới – trái – phải)
- Một quân hoặc một nhóm quân **phải có ít nhất 1 khí** để tồn tại
### 3️⃣ Luật ăn quân
- Khi một quân hoặc nhóm quân **bị bao vây hoàn toàn** (không còn khí)
  → sẽ bị **bắt và loại khỏi bàn cờ**
- Có thể ăn **nhiều quân cùng lúc**
### 4️⃣ Luật tự sát
- Không được đặt quân khiến **chính quân đó không còn khí**
- Trừ trường hợp nước đi đó **ăn được quân đối phương**
### 5️⃣ Lượt chơi
- Hai bên lần lượt đi từng nước
- Người chơi có thể **bỏ lượt (pass)** (nếu được hỗ trợ)
🏁 Kết thúc ván đấu
Ván cờ kết thúc khi:
- Cả hai bên **liên tiếp bỏ lượt**
- Hoặc người chơi **kết thúc ván**
### Cách tính thắng thua (cơ bản):
- Bên nào kiểm soát **nhiều lãnh thổ hơn** sẽ thắng
- (Phiên bản demo có thể **chưa tính điểm tự động**)
    
    Tính năng "Cờ Caro"
- ❌ Người chơi vs AI ⭕
- ♟️ Bàn cờ linh hoạt (ví dụ: 15×15 / 20×20)
- ♻ Undo / Redo nước đi
- 🤖 AI tự động đánh khi đến lượt
- 🔴 Highlight nước đi mới nhất
- ♻ New Game bắt đầu ván mới
- ⚡ Giao diện đơn giản, dễ chơi
## 🧩 Giới thiệu Cờ Caro
Cờ Caro là trò chơi trí tuệ phổ biến, dễ học nhưng khó thành thạo.  
Hai người chơi lần lượt đánh dấu quân của mình trên bàn cờ trống.
- ❌ đi trước
- ⭕ đi sau
## 🗺️ Bàn cờ
- Bàn cờ dạng **lưới vuông N × N**
- Mỗi ô chỉ được đặt **1 quân**
- Không giới hạn khu vực đặt quân
## ♟️ Luật chơi
### 1️⃣ Cách chơi
- Mỗi lượt, người chơi đặt **1 quân** vào ô trống
- Không được đánh vào ô đã có quân
### 2️⃣ Điều kiện thắng
Người chơi **thắng ngay** khi:
- Có **5 quân liên tiếp**  
  - Ngang
  - Dọc
  - Chéo chính
  - Chéo phụ
### 3️⃣ Hòa cờ
- Bàn cờ đầy
- Không có ai đạt đủ 5 quân liên tiếp
## ⌨️ Điều khiển
| Hành động | Cách thực hiện |
|----------|----------------|
| Đánh quân | Click vào ô trống |
| Undo | ⬅ Undo |
| Redo | Redo ➡ |
| Ván mới | ♻ New Game |
## 🤖 AI hoạt động
- AI tự động đánh khi đến lượt
- Ưu tiên:
  - Chặn nước thắng của người chơi
  - Tạo chuỗi 3–4 quân
- (Phiên bản đơn giản có thể đánh ngẫu nhiên)
## 🏁 Kết thúc ván đấu
- Hiển thị người **thắng / hòa**
- Khóa bàn cờ sau khi kết thúc

    Tính năng "cỜ TicTocToe"
- ❌⭕ Chơi 2 người hoặc chơi với AI
- 🧠 AI tự động đánh khi đến lượt
- ♻ Undo / Redo nước đi
- ♻ New Game bắt đầu lại
- 🔴 Highlight nước thắng
- 📱 Giao diện đơn giản, thân thiện
## 🧩 Giới thiệu Tic Tac Toe
Tic Tac Toe là trò chơi dành cho mọi lứa tuổi, giúp rèn luyện:
- Tư duy logic
- Khả năng dự đoán
- Phản xạ chiến thuật
## 🗺️ Bàn cờ
- Bàn cờ **3 × 3**
- Tổng cộng **9 ô**
- Mỗi ô chỉ được đánh **1 lần**
## ♟️ Luật chơi
### 1️⃣ Cách chơi
- Hai người chơi lần lượt đánh:
  - Người 1: ❌
  - Người 2: ⭕
- Mỗi lượt đặt **1 quân** vào ô trống
### 2️⃣ Điều kiện thắng
Người chơi **thắng** khi có **3 quân liên tiếp**:
- Ngang
- Dọc
- Chéo chính
- Chéo phụ
### 3️⃣ Hòa cờ
- Tất cả 9 ô đã được đánh
- Không có ai thắng
## ⌨️ Điều khiển
| Hành động | Cách thực hiện |
|----------|----------------|
| Đánh quân | Click vào ô trống |
| Undo | ⬅ Undo |
| Redo | Redo ➡ |
| Ván mới | ♻ New Game |
## 🤖 AI hoạt động
- AI đánh tự động khi đến lượt
- Ưu tiên:
  - Đánh nước thắng
  - Chặn nước thắng của người chơi
- Có thể dùng **Minimax** để đảm bảo AI không thua
## 🏁 Kết thúc ván đấu
- Hiển thị người thắng (❌ hoặc ⭕)
- Highlight 3 ô chiến thắng
- Khóa bàn cờ sau khi kết thúc
