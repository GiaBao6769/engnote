---
title: "Chủ đề 12FCS: Học máy và Khoa học dữ liệu"
description: ""
authors: "Gia Bao"
upload-date: "04/12/2026"
update-date: "04/12/2026"
type: ""
id: ""
thumbnail: ""
---

# I. HỌC MÁY (MACHINE LEARNING)

## 1. Khái niệm

**Học máy (Machine Learning – ML)** là một lĩnh vực thuộc Trí tuệ nhân tạo (Artificial Intelligence – AI), nghiên cứu và phát triển các thuật toán, mô hình cho phép máy tính học từ dữ liệu để thực hiện nhiệm vụ mà không cần được lập trình chi tiết cho từng trường hợp.

Học máy có nguồn gốc từ những nghiên cứu về trí tuệ máy tính của **Alan Turing**. Ông đề xuất phép thử Turing (Turing Test) nhằm đánh giá khả năng thể hiện trí thông minh của máy tính thông qua giao tiếp với con người.

**Một số ứng dụng của học máy:**
- Phân loại hình ảnh và nhận diện chữ viết.
- Lọc thư rác.
- Nhận dạng và xử lý giọng nói.
- Dịch thuật tự động.
- Dự đoán xu hướng tiêu dùng.
- Hỗ trợ chẩn đoán bệnh.
- Gợi ý sản phẩm và nội dung.

## 2. Mối quan hệ giữa AI, ML và DL

Ba khái niệm này có mối quan hệ phân cấp:

- **Trí tuệ nhân tạo (Artificial Intelligence – AI):** Lĩnh vực nghiên cứu và phát triển các hệ thống có khả năng thực hiện những nhiệm vụ thường đòi hỏi trí thông minh của con người.
- **Học máy (Machine Learning – ML):** Một nhánh của AI, cho phép máy tính học các quy luật từ dữ liệu để đưa ra dự đoán hoặc quyết định.
- **Học sâu (Deep Learning – DL):** Một nhánh của ML, sử dụng mạng nơ-ron nhân tạo có nhiều lớp để học và biểu diễn các đặc trưng phức tạp.

**Mối quan hệ:**

AI ⊃ ML ⊃ DL

**Ví dụ:**
- AI: Hệ thống chơi cờ.
- ML: Hệ thống dự đoán giá nhà dựa trên dữ liệu.
- DL: Hệ thống nhận diện khuôn mặt từ hình ảnh.

## 3. Quy trình xây dựng mô hình học máy

Một mô hình học máy được xây dựng thông qua năm bước cơ bản:

### Bước 1. Thu thập và chuẩn bị dữ liệu

Thu thập dữ liệu từ các nguồn như cơ sở dữ liệu, API, cảm biến, khảo sát hoặc trang web.

Sau khi thu thập, dữ liệu cần được xử lý:

- **Lọc dữ liệu lỗi:** Loại bỏ dữ liệu thiếu, sai định dạng hoặc không hợp lệ.
- **Chuẩn hóa dữ liệu:** Điều chỉnh thang đo, loại bỏ nhiễu, mã hóa dữ liệu văn bản thành dạng số.
- **Phân chia dữ liệu:**
  - Tập huấn luyện (*Training set*): Dùng để huấn luyện mô hình.
  - Tập kiểm tra (*Test set*): Dùng để đánh giá mô hình sau huấn luyện.

### Bước 2. Trích xuất đặc trưng (Feature Extraction)

**Đặc trưng (Feature)** là những thuộc tính hoặc đặc điểm được rút ra từ dữ liệu, có khả năng phân biệt các đối tượng hoặc ảnh hưởng đến kết quả dự đoán.

Ví dụ:
- Lọc thư rác: Từ khóa quảng cáo, tệp đính kèm, địa chỉ người gửi.
- Nhận diện chữ viết tay: Độ cong nét chữ, chiều cao ký tự, góc nghiêng.

Một số kỹ thuật phổ biến:
- TF-IDF: Biểu diễn đặc trưng của văn bản.
- PCA: Giảm chiều dữ liệu.
- One-hot encoding: Mã hóa dữ liệu phân loại.

### Bước 3. Huấn luyện mô hình (Model Training)

Sử dụng thuật toán học máy để mô hình học các quy luật và mối quan hệ giữa dữ liệu đầu vào với kết quả đầu ra.

Một số thuật toán phổ biến:

- Linear Regression (Hồi quy tuyến tính).
- Logistic Regression (Hồi quy logistic).
- Decision Tree (Cây quyết định).
- Random Forest (Rừng ngẫu nhiên).
- Support Vector Machine – SVM (Máy vector hỗ trợ).
- K-Nearest Neighbors – KNN (K láng giềng gần nhất).
- Naïve Bayes.
- Artificial Neural Network (Mạng nơ-ron nhân tạo).

Ngoài ra, quá trình huấn luyện có thể bao gồm **tinh chỉnh siêu tham số (Hyperparameter Tuning)** để tìm cấu hình phù hợp cho mô hình.

### Bước 4. Đánh giá mô hình (Model Evaluation)

Sử dụng tập kiểm tra để đánh giá hiệu suất của mô hình.

Các chỉ số phổ biến:

| Chỉ số | Ý nghĩa |
|---|---|
| Accuracy | Tỷ lệ dự đoán đúng trên tổng số mẫu. |
| Precision | Tỷ lệ dự đoán dương tính đúng trên tổng số mẫu được dự đoán dương tính. |
| Recall | Tỷ lệ mẫu dương tính thực tế được mô hình nhận diện đúng. |
| F1-score | Trung bình điều hòa của Precision và Recall. |
| ROC-AUC | Đánh giá khả năng phân biệt giữa các lớp của mô hình. |
| Confusion Matrix | Ma trận thể hiện số lượng dự đoán đúng và sai theo từng lớp. |

Nếu mô hình chưa đạt hiệu quả mong muốn, có thể:
- Thay đổi thuật toán.
- Bổ sung dữ liệu huấn luyện.
- Điều chỉnh siêu tham số.
- Lựa chọn hoặc tạo thêm đặc trưng.

### Bước 5. Triển khai mô hình (Model Deployment)

Đưa mô hình đã đạt yêu cầu vào hệ thống thực tế thông qua:
- Tích hợp vào ứng dụng web, ứng dụng di động hoặc phần mềm.
- Xây dựng API để các hệ thống khác có thể sử dụng.
- Theo dõi, bảo trì và cập nhật mô hình khi dữ liệu thực tế thay đổi.

## 4. Các thuật ngữ cơ bản trong học máy

| Thuật ngữ | Ý nghĩa |
|---|---|
| Dataset | Tập hợp dữ liệu được sử dụng trong quá trình học máy. |
| Sample | Một mẫu dữ liệu riêng lẻ trong tập dữ liệu. |
| Feature | Đặc trưng hoặc thuộc tính đầu vào của một mẫu dữ liệu. |
| Label | Nhãn hoặc kết quả mong muốn tương ứng với một mẫu dữ liệu. |
| Model | Mô hình được xây dựng thông qua quá trình học từ dữ liệu. |
| Parameter | Tham số được mô hình tự học và điều chỉnh trong quá trình huấn luyện. |
| Hyperparameter | Siêu tham số được thiết lập trước hoặc điều chỉnh nhằm kiểm soát quá trình huấn luyện. |

**Ví dụ:** Xây dựng mô hình dự đoán giá nhà:

| Diện tích | Số phòng ngủ | Giá nhà |
|---:|---:|---:|
| 60 m² | 2 | 2 tỷ |
| 80 m² | 3 | 3 tỷ |
| 100 m² | 3 | 4 tỷ |

Trong ví dụ trên:
- Dataset: Toàn bộ bảng dữ liệu.
- Sample: Mỗi dòng dữ liệu.
- Feature: Diện tích và số phòng ngủ.
- Label: Giá nhà.
- Model: Mô hình dự đoán giá nhà được huấn luyện từ dữ liệu.
- Parameter: Các hệ số mà mô hình học được.
- Hyperparameter: Các thiết lập như learning rate hoặc số lượng láng giềng K trong KNN.

## 5. Phân loại học máy

Học máy gồm ba phương pháp chính:

### 5.1. Học có giám sát (Supervised Learning)

Mô hình được huấn luyện bằng dữ liệu **đã gán nhãn**, tức mỗi mẫu dữ liệu đầu vào đi kèm với kết quả mong muốn.

**Mục tiêu:** Học mối quan hệ giữa dữ liệu đầu vào và nhãn để dự đoán kết quả cho dữ liệu mới.

Học có giám sát thường giải quyết hai dạng bài toán chính:

**a. Phân loại (Classification)**

Dự đoán một mẫu dữ liệu thuộc về lớp hoặc nhóm nào trong số các lớp đã xác định.

Ví dụ:
- Phân loại email thành thư rác và thư bình thường.
- Nhận diện hình ảnh chứa chó hoặc mèo.
- Phân loại bệnh nhân thành nhóm có nguy cơ và không có nguy cơ.

**b. Hồi quy (Regression)**

Dự đoán một giá trị số liên tục dựa trên các đặc trưng đầu vào.

Ví dụ:
- Dự đoán giá nhà dựa trên diện tích và vị trí.
- Dự đoán nhiệt độ ngày tiếp theo.
- Dự đoán doanh thu của doanh nghiệp.

**So sánh Classification và Regression:**

| Tiêu chí | Classification | Regression |
|---|---|---|
| Đầu ra | Nhãn hoặc lớp | Giá trị số liên tục |
| Mục tiêu | Phân loại đối tượng | Dự đoán giá trị |
| Ví dụ | Email có phải thư rác không? | Giá nhà là bao nhiêu? |
| Thuật toán | Logistic Regression, Naïve Bayes, SVM | Linear Regression, Decision Tree Regression |

### 5.2. Học không giám sát (Unsupervised Learning)

Mô hình được huấn luyện bằng dữ liệu **không có nhãn**.

**Mục tiêu:** Tìm kiếm cấu trúc, quy luật hoặc mối quan hệ tiềm ẩn trong dữ liệu.

**Phương pháp chính:** Phân cụm (Clustering).

**Ví dụ:** Phân nhóm khách hàng dựa trên hành vi mua sắm hoặc nhóm những hình ảnh có nội dung tương đồng.

### 5.3. Học tăng cường (Reinforcement Learning)

Một tác nhân (*Agent*) tương tác với môi trường (*Environment*) bằng cách thực hiện các hành động (*Actions*), sau đó nhận phần thưởng (*Reward*) hoặc hình phạt.

**Mục tiêu:** Học chiến lược hành động nhằm tối đa hóa tổng phần thưởng.

**Ví dụ:** Huấn luyện robot hoặc tác nhân trong trò chơi thông qua quá trình thử nghiệm và nhận phản hồi.

### Bảng so sánh ba phương pháp

| Tiêu chí | Học có giám sát | Học không giám sát | Học tăng cường |
|---|---|---|---|
| Dữ liệu | Có nhãn | Không có nhãn | Tương tác với môi trường |
| Cách học | Học từ đầu vào và kết quả đã biết | Tìm cấu trúc tiềm ẩn | Học từ phần thưởng và hình phạt |
| Mục tiêu | Dự đoán kết quả | Khám phá cấu trúc dữ liệu | Tối ưu hóa hành động |
| Ví dụ | Lọc thư rác | Phân nhóm khách hàng | Huấn luyện robot |

## 6. Ứng dụng của học máy

### 6.1. Lọc thư rác (Spam Filtering)

Phân tích nội dung, tiêu đề, địa chỉ người gửi và các đặc điểm khác của email để phân loại thư rác.

Hệ thống có thể tiếp tục cải thiện khả năng phân loại thông qua phản hồi của người dùng khi họ đánh dấu email là thư rác hoặc không phải thư rác.

### 6.2. Chẩn đoán bệnh (Medical Diagnosis)

Phân tích hình ảnh y khoa như X-quang, MRI và CT để phát hiện dấu hiệu bất thường, hỗ trợ bác sĩ trong quá trình chẩn đoán và điều trị.

### 6.3. Nhận dạng giọng nói (Speech Recognition)

Chuyển đổi giọng nói thành văn bản (*Speech-to-Text*), đồng thời nhận diện cách phát âm, giọng địa phương và ngữ điệu.

Ứng dụng: Siri, Google Assistant và Amazon Alexa.

### 6.4. Dịch tự động (Machine Translation)

Sử dụng các mô hình học máy, đặc biệt là mạng nơ-ron, để dịch văn bản giữa các ngôn ngữ và xử lý ngữ cảnh nhằm tạo ra bản dịch tự nhiên hơn.

Ứng dụng: Google Translate và Microsoft Translator.

### 6.5. Phân tích thị trường và hành vi người dùng

Phân tích lịch sử tìm kiếm, mua hàng và tương tác để:
- Dự đoán xu hướng tiêu dùng.
- Gợi ý sản phẩm phù hợp.
- Cá nhân hóa trải nghiệm khách hàng.
- Dự đoán nhu cầu thị trường.
- Phát hiện gian lận trong giao dịch trực tuyến.

# II. KHOA HỌC DỮ LIỆU (DATA SCIENCE)

## 1. Khái niệm

**Khoa học dữ liệu (Data Science)** là lĩnh vực liên ngành kết hợp kiến thức và phương pháp từ Toán học, Thống kê, Khoa học máy tính, Trí tuệ nhân tạo và Học máy để thu thập, xử lý, phân tích dữ liệu và khám phá tri thức.

Mục đích chính là khai thác giá trị từ dữ liệu để hỗ trợ dự đoán và ra quyết định.

## 2. Mục tiêu của khoa học dữ liệu

### 2.1. Khám phá tri thức (Knowledge Discovery)

Tìm ra các quy luật, xu hướng và mối quan hệ tiềm ẩn trong dữ liệu.

Một số kỹ thuật:
- Phân cụm.
- Phát hiện ngoại lệ.
- Khai phá luật kết hợp.

Ví dụ: Phát hiện mối liên hệ giữa phương pháp điều trị và kết quả điều trị của bệnh nhân.

### 2.2. Phân tích dữ liệu (Data Analysis)

Xử lý và phân tích dữ liệu để hiểu rõ đặc điểm, xu hướng và mối quan hệ giữa các yếu tố.

Ví dụ: Phân tích doanh số theo thời gian để xác định xu hướng kinh doanh.

### 2.3. Tối ưu hóa quyết định (Decision Optimization)

Sử dụng dữ liệu và thuật toán tối ưu để lựa chọn phương án phù hợp, nâng cao hiệu quả ra quyết định.

Ví dụ: Điều chỉnh chiến lược tiếp thị dựa trên phản hồi của khách hàng.

### 2.4. Trực quan hóa dữ liệu (Data Visualization)

Biểu diễn dữ liệu bằng biểu đồ, đồ thị và các hình thức trực quan khác, giúp người dùng dễ dàng quan sát, so sánh và nhận biết xu hướng.

### 2.5. Xây dựng mô hình dự đoán (Predictive Modeling)

Sử dụng dữ liệu để xây dựng mô hình có khả năng dự đoán kết quả hoặc sự kiện trong tương lai.

## 3. Một số thành tựu và ứng dụng

| Lĩnh vực | Ứng dụng |
|---|---|
| Khám phá tri thức | Phân tích giao dịch tài chính, phát hiện xu hướng và bất thường. |
| Tự động hóa | Robot phân loại hàng hóa trong kho; hệ thống canh tác thông minh. |
| Cá nhân hóa dịch vụ | Netflix, YouTube và Amazon đề xuất nội dung hoặc sản phẩm dựa trên hành vi người dùng. |
| Y tế và dự đoán | Phân tích dữ liệu y khoa để hỗ trợ chẩn đoán, điều trị và theo dõi sức khỏe. |

# III. MÁY TÍNH, THUẬT TOÁN VÀ DỮ LIỆU LỚN

## 1. Vai trò của máy tính trong khoa học dữ liệu và học máy

Máy tính là nền tảng hạ tầng thiết yếu cho việc thu thập, lưu trữ, xử lý và phân tích dữ liệu.

Các vai trò chính:

- **Tốc độ xử lý cao:** Thực hiện nhanh các phép tính phức tạp và huấn luyện mô hình.
- **Khả năng lưu trữ lớn:** Quản lý và truy xuất khối lượng dữ liệu lớn.
- **Xử lý đa nhiệm và song song:** Thực hiện nhiều tác vụ đồng thời, rút ngắn thời gian xử lý.
- **Kết nối mạng:** Thu thập, chia sẻ và đồng bộ dữ liệu từ nhiều nguồn.
- **Mở rộng năng lực tính toán:** Điện toán đám mây cho phép sử dụng tài nguyên tính toán linh hoạt.
- **Hỗ trợ phần cứng chuyên dụng:** GPU và TPU tăng tốc các phép tính phục vụ AI và học máy.

## 2. Các giai đoạn phát triển của công nghệ xử lý dữ liệu

| Giai đoạn | Đặc điểm |
|---|---|
| 1945–1955 | Xử lý dữ liệu quy mô nhỏ, sử dụng các công cụ thống kê cơ bản; máy tính chủ yếu phục vụ nghiên cứu. |
| 1965–1980 | Hệ điều hành đa nhiệm xuất hiện, hỗ trợ xử lý các tác vụ phức tạp hơn. |
| 1980–2000 | Máy tính cá nhân phổ biến; dữ liệu mạng và ứng dụng học máy bắt đầu phát triển. |
| 2000–nay | Điện toán đám mây, GPU và TPU phát triển, thúc đẩy AI và học máy. |

## 3. Quy trình triển khai một dự án khoa học dữ liệu

Một dự án khoa học dữ liệu thường trải qua sáu bước:

1. **Xác định vấn đề:** Xác lập mục tiêu hoặc câu hỏi cần giải quyết.
2. **Thu thập dữ liệu:** Tìm kiếm và tổng hợp dữ liệu từ nhiều nguồn.
3. **Chuẩn bị dữ liệu:** Làm sạch, xử lý và trực quan hóa dữ liệu.
4. **Xây dựng mô hình:** Lựa chọn thuật toán phù hợp và huấn luyện mô hình.
5. **Đánh giá mô hình:** Sử dụng dữ liệu kiểm tra để đo lường hiệu quả.
6. **Triển khai:** Đưa mô hình vào môi trường thực tế để giải quyết vấn đề.

**Vai trò của máy tính trong quy trình:** Máy tính đảm nhiệm việc lưu trữ, xử lý, phân tích, trực quan hóa dữ liệu và thực thi các thuật toán. Điện toán đám mây còn giúp mở rộng tài nguyên tính toán và hỗ trợ xử lý dữ liệu lớn.

## 4. Dữ liệu lớn (Big Data)

### 4.1. Khái niệm

**Dữ liệu lớn (Big Data)** là tập hợp dữ liệu có quy mô và độ phức tạp lớn, khiến các công cụ và phương pháp xử lý dữ liệu truyền thống gặp khó khăn trong việc lưu trữ, quản lý và xử lý hiệu quả.

### 4.2. Năm đặc trưng của dữ liệu lớn (5V)

| Đặc trưng | Tiếng Anh | Ý nghĩa |
|---|---|---|
| Khối lượng | Volume | Lượng dữ liệu rất lớn, vượt khả năng xử lý truyền thống. |
| Tốc độ | Velocity | Dữ liệu được tạo ra và xử lý với tốc độ cao. |
| Đa dạng | Variety | Dữ liệu tồn tại dưới nhiều dạng: văn bản, hình ảnh, âm thanh, video,... |
| Độ tin cậy | Veracity | Mức độ chính xác và đáng tin cậy của dữ liệu. |
| Giá trị | Value | Giá trị hữu ích mà dữ liệu mang lại cho việc phân tích và ra quyết định. |

### 4.3. Tính ưu việt của máy tính và thuật toán trong xử lý dữ liệu lớn

- **Tốc độ xử lý nhanh:** Thực hiện khối lượng lớn phép tính trong thời gian ngắn.
- **Lưu trữ và quản lý hiệu quả:** Quản lý dữ liệu có quy mô lớn.
- **Độ chính xác cao:** Hạn chế sai sót trong quá trình xử lý.
- **Tự động hóa:** Tự động làm sạch, phân loại và gán nhãn dữ liệu.
- **Phân tích và dự đoán:** Phát hiện quy luật, xu hướng và xây dựng mô hình dự đoán.
- **Khả năng mở rộng:** Tăng tài nguyên xử lý khi khối lượng dữ liệu tăng.
- **Bảo mật:** Hỗ trợ bảo vệ và quản lý dữ liệu.
- **Ứng dụng rộng rãi:** Phục vụ nhiều lĩnh vực như y tế, tài chính, thương mại và nghiên cứu khoa học.

### 4.4. Một số ví dụ ứng dụng

- **GPT-3:** Theo tài liệu gốc, OpenAI sử dụng 1.024 GPU để huấn luyện mô hình trên 570 GB dữ liệu trong 34 ngày.
- **AlphaFold 2:** Hỗ trợ dự đoán cấu trúc protein, rút ngắn đáng kể thời gian nghiên cứu.
- **Foldseek Cluster:** Theo tài liệu gốc, năm 2023, thuật toán này đã gom cụm 2,3 triệu protein dựa trên cấu trúc 3D trong vòng năm ngày.

# IV. TỔNG KẾT KIẾN THỨC

## 1. Các khái niệm cần nhớ

| Khái niệm | Nội dung cốt lõi |
|---|---|
| AI | Lĩnh vực nghiên cứu và phát triển hệ thống có khả năng thực hiện các nhiệm vụ đòi hỏi trí thông minh. |
| Machine Learning | Cho phép máy tính học từ dữ liệu thông qua thuật toán và mô hình. |
| Deep Learning | Nhánh của học máy sử dụng mạng nơ-ron nhiều lớp. |
| Data Science | Khai thác dữ liệu bằng các phương pháp liên ngành để khám phá tri thức và hỗ trợ ra quyết định. |
| Big Data | Dữ liệu có quy mô, tốc độ và độ đa dạng lớn, khó xử lý bằng phương pháp truyền thống. |

## 2. Các nội dung trọng tâm

- **Học máy:** Khái niệm, mối quan hệ AI – ML – DL, năm bước xây dựng mô hình, các thuật ngữ cơ bản, ba phương pháp học máy và các ứng dụng.
- **Khoa học dữ liệu:** Khái niệm, mục tiêu và các thành tựu ứng dụng.
- **Máy tính:** Vai trò trong xử lý dữ liệu, học máy và khoa học dữ liệu.
- **Dữ liệu lớn:** Khái niệm, năm đặc trưng 5V và tính ưu việt của máy tính, thuật toán trong xử lý dữ liệu lớn.

## 3. Mối quan hệ giữa các lĩnh vực

- AI là lĩnh vực rộng, trong đó học máy là một nhánh nghiên cứu.
- Học sâu là một nhánh của học máy.
- Học máy cung cấp các thuật toán và mô hình có khả năng học từ dữ liệu.
- Khoa học dữ liệu sử dụng nhiều phương pháp, bao gồm thống kê, học máy và khoa học máy tính, để khai thác giá trị từ dữ liệu.
- Máy tính và thuật toán cung cấp nền tảng để xử lý dữ liệu, xây dựng mô hình và giải quyết các bài toán dữ liệu lớn.

**Kết luận:** Học máy, khoa học dữ liệu, máy tính và thuật toán có mối quan hệ chặt chẽ. Sự kết hợp của chúng giúp khai thác dữ liệu, khám phá tri thức, dự đoán xu hướng, tự động hóa và hỗ trợ con người đưa ra quyết định hiệu quả hơn.