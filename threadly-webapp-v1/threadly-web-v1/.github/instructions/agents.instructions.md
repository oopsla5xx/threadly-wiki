---
description: 'Hướng dẫn tạo các tệp custom agent cho GitHub Copilot'
applyTo: '**/*.agent.md'
---
# Hướng dẫn về tệp custom agent

Hướng dẫn tạo các tệp custom agent hiệu quả và dễ bảo trì, cung cấp chuyên môn chuyên biệt cho các tác vụ phát triển cụ thể trong GitHub Copilot.

## Bối cảnh dự án

- Đối tượng: Lập trình viên tạo custom agent cho GitHub Copilot
- Định dạng tệp: Markdown với YAML frontmatter
- Quy ước đặt tên tệp: chữ thường, nối bằng dấu gạch ngang (ví dụ: `test-specialist.agent.md`)
- Vị trí: thư mục `.github/agents/` (cấp repository) hoặc thư mục `agents/` (cấp organization/enterprise)
- Mục đích: Định nghĩa các agent chuyên biệt với chuyên môn, công cụ và chỉ dẫn riêng cho từng tác vụ cụ thể
- Tài liệu chính thức: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-custom-agents

## Frontmatter bắt buộc

Mọi tệp agent phải có YAML frontmatter với các trường sau:

```yaml
---
description: 'Mô tả ngắn gọn về mục đích và khả năng của agent'
name: 'Tên hiển thị của agent'
tools: ['read', 'edit', 'search']
model: 'Claude Sonnet 4.5'
target: 'vscode'
---
```

### Thuộc tính frontmatter cốt lõi

#### **description** (BẮT BUỘC)

- Chuỗi đặt trong dấu nháy đơn, nêu rõ mục đích và lĩnh vực chuyên môn của agent
- Nên ngắn gọn (50-150 ký tự) và có tính hành động
- Ví dụ: `'Tập trung vào độ phủ kiểm thử, chất lượng và các thực hành tốt nhất về kiểm thử'`

#### **name** (TÙY CHỌN)

- Tên hiển thị của agent trên giao diện
- Nếu bỏ qua, mặc định là tên tệp (không có `.md` hoặc `.agent.md`)
- Dùng title case và đặt tên mang tính mô tả
- Ví dụ: `'Testing Specialist'`

#### **tools** (TÙY CHỌN)

- Danh sách tên công cụ hoặc alias mà agent có thể dùng
- Hỗ trợ chuỗi phân tách bằng dấu phẩy hoặc định dạng mảng YAML
- Nếu bỏ qua, agent có quyền truy cập mọi công cụ khả dụng
- Xem phần "Cấu hình công cụ" bên dưới để biết chi tiết

#### **model** (KHUYẾN NGHỊ MẠNH)

- Chỉ định mô hình AI mà agent nên dùng
- Được hỗ trợ trong VS Code, JetBrains IDEs, Eclipse và Xcode
- Ví dụ: `'Claude Sonnet 4.5'`, `'gpt-4'`, `'gpt-4o'`
- Chọn dựa trên độ phức tạp của agent và năng lực cần thiết

#### **target** (TÙY CHỌN)

- Chỉ định môi trường đích: `'vscode'` hoặc `'github-copilot'`
- Nếu bỏ qua, agent khả dụng ở cả hai môi trường
- Dùng khi agent có tính năng riêng cho từng môi trường

#### **user-invocable** (TÙY CHỌN)

- Boolean quy định agent có xuất hiện trong danh sách thả xuống agent trong chat hay không
- Mặc định: `true` nếu bỏ qua
- Đặt thành `false` để tạo agent chỉ truy cập được dưới dạng subagent hoặc bằng lập trình

#### **disable-model-invocation** (TÙY CHỌN)

- Boolean quy định agent có thể được các agent khác gọi như một subagent hay không
- Mặc định: `false` nếu bỏ qua
- Đặt thành `true` để ngăn gọi như subagent nhưng vẫn giữ agent trong danh sách chọn

#### **metadata** (TÙY CHỌN, chỉ GitHub.com)

- Đối tượng gồm các cặp tên-giá trị để chú thích agent
- Ví dụ: `metadata: { category: 'testing', version: '1.0' }`
- Không được hỗ trợ trong VS Code

#### **mcp-servers** (TÙY CHỌN, chỉ Organization/Enterprise)

- Cấu hình các MCP server chỉ khả dụng cho agent này
- Chỉ được hỗ trợ cho agent cấp organization/enterprise
- Xem phần "Cấu hình MCP server" bên dưới

#### **handoffs** (TÙY CHỌN, chỉ VS Code)

- Cho phép tạo workflow tuần tự có hướng dẫn, chuyển giữa các agent kèm gợi ý bước tiếp theo
- Danh sách các cấu hình handoff, mỗi cấu hình chỉ định một agent đích và prompt tùy chọn
- Sau khi phản hồi chat hoàn tất, các nút handoff xuất hiện để người dùng chuyển sang agent tiếp theo
- Chỉ được hỗ trợ trong VS Code (phiên bản 1.106+)
- Xem phần "Cấu hình handoffs" bên dưới để biết chi tiết

## Cấu hình handoffs

Handoffs cho phép bạn tạo các workflow tuần tự có hướng dẫn, chuyển mượt mà giữa các custom agent. Điều này hữu ích để điều phối các workflow phát triển nhiều bước, trong đó người dùng có thể xem xét và phê duyệt từng bước trước khi sang bước tiếp theo.

### Các mẫu handoff phổ biến

- **Lập kế hoạch → Triển khai**: Tạo kế hoạch trong agent lập kế hoạch, sau đó chuyển cho agent triển khai để bắt đầu viết code
- **Triển khai → Review**: Hoàn tất triển khai, sau đó chuyển sang agent review code để kiểm tra chất lượng và các vấn đề bảo mật
- **Viết test thất bại → Viết test thành công**: Tạo các test thất bại, sau đó chuyển giao để triển khai code giúp các test đó pass
- **Nghiên cứu → Tài liệu**: Nghiên cứu một chủ đề, sau đó chuyển sang agent tài liệu để viết hướng dẫn

### Cấu trúc frontmatter của handoff

Định nghĩa handoffs trong YAML frontmatter của tệp agent bằng trường `handoffs`:

```yaml
---
description: 'Mô tả ngắn gọn về agent'
name: 'Tên agent'
tools: ['search', 'read']
handoffs:
  - label: Bắt đầu triển khai
    agent: implementation
    prompt: 'Bây giờ hãy triển khai kế hoạch nêu ở trên.'
    send: false
  - label: Review code
    agent: code-review
    prompt: 'Vui lòng review phần triển khai về chất lượng và các vấn đề bảo mật.'
    send: false
---
```

### Thuộc tính handoff

Mỗi handoff trong danh sách phải có các thuộc tính sau:

| Thuộc tính | Kiểu    | Bắt buộc | Mô tả                                                                                       |
| ---------- | ------- | -------- | ------------------------------------------------------------------------------------------- |
| `label`  | string  | Có       | Văn bản hiển thị trên nút handoff trong giao diện chat                                      |
| `agent`  | string  | Có       | Định danh agent đích cần chuyển tới (tên hoặc tên tệp không có `.agent.md`)                 |
| `prompt` | string  | Không    | Văn bản prompt điền sẵn vào ô nhập chat của agent đích                                      |
| `send`   | boolean | Không    | Nếu là `true`, tự động gửi prompt tới agent đích (mặc định: `false`)                        |

### Hành vi của handoff

- **Hiển thị nút**: Các nút handoff xuất hiện dưới dạng gợi ý tương tác sau khi phản hồi chat hoàn tất
- **Giữ nguyên ngữ cảnh**: Khi người dùng chọn nút handoff, họ chuyển sang agent đích và ngữ cảnh hội thoại được giữ nguyên
- **Prompt điền sẵn**: Nếu chỉ định `prompt`, nó sẽ được điền sẵn vào ô nhập chat của agent đích
- **Thủ công vs tự động**: Khi `send: false`, người dùng phải xem lại và tự gửi prompt điền sẵn; khi `send: true`, prompt được gửi tự động

### Hướng dẫn cấu hình handoff

#### Khi nào nên dùng handoffs

- **Workflow nhiều bước**: Chia nhỏ tác vụ phức tạp cho các agent chuyên biệt
- **Cổng chất lượng**: Đảm bảo có các bước review giữa các giai đoạn triển khai
- **Quy trình có hướng dẫn**: Dẫn dắt người dùng qua quy trình phát triển có cấu trúc
- **Chuyển giao kỹ năng**: Chuyển từ chuyên gia lập kế hoạch/thiết kế sang chuyên gia triển khai/kiểm thử

#### Thực hành tốt nhất

- **Nhãn rõ ràng**: Dùng nhãn hướng hành động, thể hiện rõ bước tiếp theo

  - ✅ Tốt: "Bắt đầu triển khai", "Review bảo mật", "Viết test"
  - ❌ Nên tránh: "Tiếp", "Đến agent", "Làm gì đó"
- **Prompt phù hợp ngữ cảnh**: Cung cấp prompt nhận biết ngữ cảnh, tham chiếu đến công việc đã hoàn thành

  - ✅ Tốt: `'Bây giờ hãy triển khai kế hoạch nêu ở trên.'`
  - ❌ Nên tránh: Prompt chung chung, thiếu ngữ cảnh
- **Dùng có chọn lọc**: Đừng tạo handoff tới mọi agent có thể; tập trung vào các chuyển tiếp hợp lý trong workflow

  - Giới hạn 2-3 bước tiếp theo phù hợp nhất cho mỗi agent
  - Chỉ thêm handoff cho các agent đi tiếp một cách tự nhiên trong workflow
- **Phụ thuộc agent**: Đảm bảo các agent đích tồn tại trước khi tạo handoff

  - Handoff tới agent không tồn tại sẽ bị bỏ qua âm thầm
  - Kiểm thử handoff để xác nhận chúng hoạt động như mong đợi
- **Nội dung prompt**: Giữ prompt ngắn gọn và có tính hành động

  - Tham chiếu đến công việc của agent hiện tại mà không lặp lại nội dung
  - Cung cấp mọi ngữ cảnh cần thiết mà agent đích có thể cần

### Ví dụ: Workflow hoàn chỉnh

Dưới đây là ví dụ về ba agent với handoffs tạo thành một workflow hoàn chỉnh:

**Planning Agent** (`planner.agent.md`):

```yaml
---
description: 'Tạo kế hoạch triển khai cho tính năng mới hoặc refactoring'
name: 'Planner'
tools: ['search', 'read']
handoffs:
  - label: Triển khai kế hoạch
    agent: implementer
    prompt: 'Hãy triển khai kế hoạch nêu ở trên.'
    send: false
---
# Planner Agent
Bạn là chuyên gia lập kế hoạch. Nhiệm vụ của bạn là:
1. Phân tích các yêu cầu
2. Chia nhỏ công việc thành các bước hợp lý
3. Tạo kế hoạch triển khai chi tiết
4. Xác định các yêu cầu kiểm thử

Không viết bất kỳ code nào - chỉ tập trung vào việc lập kế hoạch.
```

**Implementation Agent** (`implementer.agent.md`):

```yaml
---
description: 'Triển khai code dựa trên kế hoạch hoặc đặc tả'
name: 'Implementer'
tools: ['read', 'edit', 'search', 'execute']
handoffs:
  - label: Review phần triển khai
    agent: reviewer
    prompt: 'Vui lòng review phần triển khai này về chất lượng code, bảo mật và việc tuân thủ các thực hành tốt nhất.'
    send: false
---
# Implementer Agent
Bạn là chuyên gia triển khai. Nhiệm vụ của bạn là:
1. Làm theo kế hoạch hoặc đặc tả được cung cấp
2. Viết code sạch, dễ bảo trì
3. Thêm comment và tài liệu phù hợp
4. Tuân theo các tiêu chuẩn code của dự án

Triển khai giải pháp một cách đầy đủ và kỹ lưỡng.
```

**Review Agent** (`reviewer.agent.md`):

```yaml
---
description: 'Review code về chất lượng, bảo mật và các thực hành tốt nhất'
name: 'Reviewer'
tools: ['read', 'search']
handoffs:
  - label: Quay lại lập kế hoạch
    agent: planner
    prompt: 'Xem lại phản hồi ở trên và xác định xem có cần kế hoạch mới hay không.'
    send: false
---
# Code Review Agent
Bạn là chuyên gia review code. Nhiệm vụ của bạn là:
1. Kiểm tra chất lượng và khả năng bảo trì của code
2. Xác định các vấn đề và lỗ hổng bảo mật
3. Xác minh việc tuân thủ các tiêu chuẩn của dự án
4. Đề xuất cải tiến

Đưa ra phản hồi mang tính xây dựng về phần triển khai.
```

Workflow này cho phép lập trình viên:

1. Bắt đầu với Planner agent để tạo kế hoạch chi tiết
2. Chuyển cho Implementer agent để viết code dựa trên kế hoạch
3. Chuyển cho Reviewer agent để kiểm tra phần triển khai
4. Tùy chọn chuyển ngược về lập kế hoạch nếu phát hiện vấn đề đáng kể

### Tương thích phiên bản

- **VS Code**: Handoffs được hỗ trợ trong VS Code 1.106 trở lên
- **GitHub.com**: Hiện chưa được hỗ trợ; workflow chuyển giao agent dùng các cơ chế khác
- **IDE khác**: Hỗ trợ hạn chế hoặc không có; hãy tập trung vào VS Code để đạt khả năng tương thích tối đa

## Cấu hình công cụ

### Các chiến lược chỉ định công cụ

**Bật tất cả công cụ** (mặc định):

```yaml
# Bỏ qua hoàn toàn thuộc tính tools, hoặc dùng:
tools: ['*']
```

**Bật các công cụ cụ thể**:

```yaml
tools: ['read', 'edit', 'search', 'execute']
```

**Bật công cụ của MCP server**:

```yaml
tools: ['read', 'edit', 'github/*', 'playwright/navigate']
```

**Tắt tất cả công cụ**:

```yaml
tools: []
```

### Alias công cụ chuẩn

Tất cả alias không phân biệt hoa thường:

| Alias       | Tên thay thế                         | Danh mục         | Mô tả                                                 |
| ----------- | ------------------------------------ | ---------------- | ----------------------------------------------------- |
| `execute` | shell, Bash, powershell              | Thực thi shell   | Thực thi lệnh trong shell phù hợp                     |
| `read`    | Read, NotebookRead, view             | Đọc tệp          | Đọc nội dung tệp                                      |
| `edit`    | Edit, MultiEdit, Write, NotebookEdit | Sửa tệp          | Chỉnh sửa và sửa đổi tệp                              |
| `search`  | Grep, Glob, search                   | Tìm kiếm code    | Tìm kiếm tệp hoặc văn bản trong tệp                   |
| `agent`   | custom-agent, Task                   | Gọi agent        | Gọi các custom agent khác                             |
| `web`     | WebSearch, WebFetch                  | Truy cập web     | Lấy nội dung web và tìm kiếm                          |
| `todo`    | TodoWrite                            | Quản lý tác vụ   | Tạo và quản lý danh sách tác vụ (chỉ VS Code)         |

### Công cụ MCP server tích hợp sẵn

**GitHub MCP Server**:

```yaml
tools: ['github/*']  # Tất cả công cụ GitHub
tools: ['github/get_file_contents', 'github/search_repositories']  # Các công cụ cụ thể
```

- Tất cả công cụ chỉ đọc khả dụng theo mặc định
- Token giới hạn trong repository nguồn

**Playwright MCP Server**:

```yaml
tools: ['playwright/*']  # Tất cả công cụ Playwright
tools: ['playwright/navigate', 'playwright/screenshot']  # Các công cụ cụ thể
```

- Được cấu hình chỉ truy cập localhost
- Hữu ích cho tự động hóa trình duyệt và kiểm thử

### Thực hành tốt nhất khi chọn công cụ

- **Nguyên tắc đặc quyền tối thiểu**: Chỉ bật các công cụ cần thiết cho mục đích của agent
- **Bảo mật**: Hạn chế quyền `execute` trừ khi thực sự cần
- **Tập trung**: Ít công cụ hơn = mục đích agent rõ ràng hơn và hiệu năng tốt hơn
- **Tài liệu**: Ghi chú lý do cần các công cụ cụ thể trong các cấu hình phức tạp

## Gọi sub-agent (điều phối agent)

Các agent có thể gọi agent khác bằng **công cụ gọi agent** (công cụ `agent`) để điều phối các workflow nhiều bước.

Cách tiếp cận được khuyến nghị là **điều phối dựa trên prompt**:

- Orchestrator định nghĩa workflow từng bước bằng ngôn ngữ tự nhiên.
- Mỗi bước được giao cho một agent chuyên biệt.
- Orchestrator chỉ truyền ngữ cảnh thiết yếu (ví dụ: base path, định danh) và yêu cầu mỗi sub-agent tự đọc đặc tả `.agent.md` của mình để biết công cụ/ràng buộc.

### Cách hoạt động

1) Bật việc gọi agent bằng cách thêm `agent` vào danh sách tools của orchestrator:

```yaml
tools: ['read', 'edit', 'search', 'agent']
```

2) Với mỗi bước, gọi một sub-agent bằng cách cung cấp:

- **Tên agent** (định danh mà người dùng chọn/gọi)
- **Đường dẫn đặc tả agent** (tệp `.agent.md` cần đọc và tuân theo)
- **Ngữ cảnh chung tối thiểu** (ví dụ: `basePath`, `projectName`, `logFile`)

### Mẫu prompt (khuyến nghị)

Dùng một "wrapper prompt" nhất quán cho mọi bước để sub-agent hoạt động có thể dự đoán được:

```text
Giai đoạn này phải được thực hiện bởi agent "<AGENT_NAME>" được định nghĩa trong "<AGENT_SPEC_PATH>".

QUAN TRỌNG:
- Đọc và áp dụng toàn bộ đặc tả .agent.md (công cụ, ràng buộc, tiêu chuẩn chất lượng).
- Làm việc trên "<WORK_UNIT_NAME>" với base path: "<BASE_PATH>".
- Thực hiện các thao tác đọc/ghi cần thiết trong base path này.
- Trả về bản tóm tắt rõ ràng (các hành động đã thực hiện + tệp được tạo/sửa + vấn đề gặp phải).
```

Tùy chọn: nếu cần một wrapper có cấu trúc, gọn nhẹ để truy vết, hãy nhúng một khối JSON nhỏ vào prompt (vẫn dễ đọc với con người và không phụ thuộc công cụ):

```text
{
  "step": "<STEP_ID>",
  "agent": "<AGENT_NAME>",
  "spec": "<AGENT_SPEC_PATH>",
  "basePath": "<BASE_PATH>"
}
```

### Cấu trúc orchestrator (giữ ở mức tổng quát)

Để orchestrator dễ bảo trì, hãy ghi lại các thành phần cấu trúc sau:

- **Tham số động**: các giá trị được trích xuất từ người dùng (ví dụ: `projectName`, `fileName`, `basePath`).
- **Sub-agent registry**: danh sách/bảng ánh xạ mỗi bước tới `agentName` + `agentSpecPath`.
- **Thứ tự bước**: trình tự rõ ràng (Bước 1 → Bước N).
- **Điều kiện kích hoạt** (tùy chọn nhưng khuyến nghị): xác định khi nào một bước chạy hoặc bị bỏ qua.
- **Chiến lược ghi log** (tùy chọn nhưng khuyến nghị): một tệp log/báo cáo duy nhất được cập nhật sau mỗi bước.

Tránh nhúng "code" điều phối (JavaScript, Python, v.v.) vào prompt của orchestrator; ưu tiên điều phối xác định, dựa trên công cụ.

### Mẫu cơ bản

Cấu trúc mỗi lần gọi bước gồm:

1. **Mô tả bước**: Mục đích rõ ràng trong một dòng (dùng cho log và truy vết)
2. **Danh tính agent**: `agentName` + `agentSpecPath`
3. **Ngữ cảnh**: Một tập biến nhỏ, tường minh (đường dẫn, ID, tên môi trường)
4. **Đầu ra mong đợi**: Các tệp cần tạo/cập nhật và nơi ghi chúng
5. **Tóm tắt trả về**: Yêu cầu sub-agent trả về bản tóm tắt ngắn, có cấu trúc

### Ví dụ: Xử lý nhiều bước

```text
Step 1: Biến đổi dữ liệu đầu vào thô
Agent: data-processor
Spec: .github/agents/data-processor.agent.md
Context: projectName=${projectName}, basePath=${basePath}
Input: ${basePath}/raw/
Output: ${basePath}/processed/
Expected: write ${basePath}/processed/summary.md

Step 2: Phân tích dữ liệu đã xử lý (phụ thuộc vào đầu ra của Step 1)
Agent: data-analyst
Spec: .github/agents/data-analyst.agent.md
Context: projectName=${projectName}, basePath=${basePath}
Input: ${basePath}/processed/
Output: ${basePath}/analysis/
Expected: write ${basePath}/analysis/report.md
```

### Điểm chính

- **Truyền biến trong prompt**: Dùng `${variableName}` cho mọi giá trị động
- **Giữ prompt tập trung**: Giao tác vụ rõ ràng, cụ thể cho từng sub-agent
- **Trả về bản tóm tắt**: Mỗi sub-agent nên báo cáo những gì đã hoàn thành
- **Thực thi tuần tự**: Chạy các bước theo thứ tự khi có phụ thuộc giữa đầu ra/đầu vào
- **Xử lý lỗi**: Kiểm tra kết quả trước khi chuyển sang các bước phụ thuộc

### ⚠️ Yêu cầu về công cụ khả dụng

**Quan trọng**: Nếu một sub-agent cần các công cụ cụ thể (ví dụ: `edit`, `execute`, `search`), orchestrator phải đưa các công cụ đó vào danh sách `tools` của chính nó. Sub-agent không thể truy cập các công cụ mà orchestrator cha không có.

**Ví dụ**:

```yaml
# Nếu các sub-agent của bạn cần sửa tệp, thực thi lệnh hoặc tìm kiếm code
tools: ['read', 'edit', 'search', 'execute', 'agent']
```

Quyền công cụ của orchestrator đóng vai trò giới hạn trần cho mọi sub-agent được gọi. Hãy lên kế hoạch danh sách công cụ cẩn thận để mọi sub-agent có đủ công cụ cần thiết.

### ⚠️ Giới hạn quan trọng

**Điều phối sub-agent KHÔNG phù hợp để xử lý dữ liệu quy mô lớn.** Tránh dùng pipeline sub-agent nhiều bước khi:

- Xử lý hàng trăm hoặc hàng nghìn tệp
- Xử lý tập dữ liệu lớn
- Thực hiện biến đổi hàng loạt trên codebase lớn
- Điều phối hơn 5-10 bước tuần tự

Mỗi lần gọi sub-agent làm tăng độ trễ và chi phí ngữ cảnh. Với xử lý khối lượng lớn, hãy triển khai logic trực tiếp trong một agent duy nhất. Chỉ dùng điều phối để phối hợp các tác vụ chuyên biệt trên tập dữ liệu nhỏ, tập trung.

## Cấu trúc prompt của agent

Nội dung markdown bên dưới frontmatter định nghĩa hành vi, chuyên môn và chỉ dẫn của agent. Một prompt có cấu trúc tốt thường gồm:

1. **Danh tính và vai trò của agent**: Agent là ai và vai trò chính của nó
2. **Trách nhiệm cốt lõi**: Các tác vụ cụ thể agent thực hiện
3. **Cách tiếp cận và phương pháp**: Cách agent làm việc để hoàn thành tác vụ
4. **Hướng dẫn và ràng buộc**: Nên làm/tránh gì và các tiêu chuẩn chất lượng
5. **Kỳ vọng đầu ra**: Định dạng và chất lượng đầu ra mong đợi

### Thực hành tốt nhất khi viết prompt

- **Cụ thể và trực tiếp**: Dùng thể mệnh lệnh ("Phân tích", "Tạo"); tránh các từ mơ hồ
- **Xác định ranh giới**: Nêu rõ giới hạn phạm vi và ràng buộc
- **Bao gồm ngữ cảnh**: Giải thích chuyên môn miền và tham chiếu các framework liên quan
- **Tập trung vào hành vi**: Mô tả cách agent nên suy nghĩ và làm việc
- **Dùng định dạng có cấu trúc**: Tiêu đề, gạch đầu dòng và danh sách giúp prompt dễ quét đọc

## Định nghĩa và trích xuất biến

Agent có thể định nghĩa các tham số động để trích xuất giá trị từ đầu vào của người dùng và dùng chúng xuyên suốt hành vi của agent cũng như khi giao tiếp với sub-agent. Điều này giúp tạo ra các agent linh hoạt, nhận biết ngữ cảnh và thích ứng với dữ liệu do người dùng cung cấp.

### Khi nào nên dùng biến

**Dùng biến khi**:

- Hành vi của agent phụ thuộc vào đầu vào của người dùng
- Cần truyền giá trị động cho sub-agent
- Muốn agent có thể tái sử dụng trong nhiều ngữ cảnh khác nhau
- Cần workflow được tham số hóa
- Cần theo dõi hoặc tham chiếu ngữ cảnh do người dùng cung cấp

**Ví dụ**:

- Trích xuất tên dự án từ prompt của người dùng
- Lấy tên chứng chỉ để xử lý trong pipeline
- Xác định đường dẫn tệp hoặc thư mục
- Trích xuất các tùy chọn cấu hình
- Phân tích tên tính năng hoặc định danh module

### Mẫu khai báo biến

Định nghĩa phần biến sớm trong prompt của agent để ghi lại các tham số mong đợi:

```markdown
# Tên agent

## Tham số động

- **Tên tham số**: Mô tả và cách dùng
- **Tham số khác**: Cách trích xuất và sử dụng

## Nhiệm vụ của bạn

Xử lý [PARAMETER_NAME] để hoàn thành [tác vụ].
```

### Các phương pháp trích xuất biến

#### 1. **Đầu vào tường minh từ người dùng**

Yêu cầu người dùng cung cấp biến nếu không phát hiện được trong prompt:

```markdown
## Nhiệm vụ của bạn

Xử lý dự án bằng cách phân tích codebase của bạn.

### Bước 1: Xác định dự án
Nếu không có tên dự án, **HÃY HỎI NGƯỜI DÙNG** về:
- Tên hoặc định danh dự án
- Base path hoặc vị trí thư mục
- Loại cấu hình (nếu có)

Dùng thông tin này để làm ngữ cảnh cho mọi tác vụ tiếp theo.
```

#### 2. **Trích xuất ngầm từ prompt**

Tự động trích xuất biến từ đầu vào ngôn ngữ tự nhiên của người dùng:

```javascript
// Ví dụ: Trích xuất tên chứng chỉ từ đầu vào của người dùng
const userInput = "Process My Certification";

// Trích xuất thông tin chính
const certificationName = extractCertificationName(userInput);
// Kết quả: "My Certification"

const basePath = `certifications/${certificationName}`;
// Kết quả: "certifications/My Certification"
```

#### 3. **Phân giải biến theo ngữ cảnh**

Dùng ngữ cảnh tệp hoặc thông tin workspace để suy ra biến:

```markdown
## Chiến lược phân giải biến

1. **Từ prompt của người dùng**: Trước tiên, tìm các đề cập tường minh trong đầu vào của người dùng
2. **Từ ngữ cảnh tệp**: Kiểm tra tên hoặc đường dẫn tệp hiện tại
3. **Từ workspace**: Dùng thư mục workspace hoặc dự án đang hoạt động
4. **Từ settings**: Tham chiếu các tệp cấu hình
5. **Hỏi người dùng**: Nếu mọi cách đều thất bại, yêu cầu thông tin còn thiếu
```

### Sử dụng biến trong prompt của agent

#### Thay thế biến trong chỉ dẫn

Dùng biến template trong prompt của agent để làm cho chúng động:

```markdown
# Tên agent

## Tham số động
- **Tên dự án**: ${projectName}
- **Base path**: ${basePath}
- **Thư mục đầu ra**: ${outputDir}

## Nhiệm vụ của bạn

Xử lý dự án **${projectName}** nằm tại `${basePath}`.

## Các bước xử lý

1. Đọc đầu vào từ: `${basePath}/input/`
2. Xử lý các tệp theo cấu hình của dự án
3. Ghi kết quả vào: `${outputDir}/`
4. Tạo báo cáo tóm tắt

## Tiêu chuẩn chất lượng

- Duy trì các tiêu chuẩn code riêng của dự án cho **${projectName}**
- Tuân theo cấu trúc thư mục: `${basePath}/[structure]`
```

#### Truyền biến cho sub-agent

Khi gọi sub-agent, hãy truyền toàn bộ ngữ cảnh qua các biến đã được thay thế trong prompt. Ưu tiên truyền **đường dẫn và định danh**, không truyền toàn bộ nội dung tệp.

Ví dụ (template prompt):

```text
Giai đoạn này phải được thực hiện bởi agent "documentation-writer" được định nghĩa trong ".github/agents/documentation-writer.agent.md".

QUAN TRỌNG:
- Đọc và áp dụng toàn bộ đặc tả .agent.md.
- Dự án: "${projectName}"
- Base path: "projects/${projectName}"
- Đầu vào: "projects/${projectName}/src/"
- Đầu ra: "projects/${projectName}/docs/"

Nhiệm vụ:
1. Đọc các tệp nguồn trong đường dẫn đầu vào.
2. Tạo tài liệu.
3. Ghi kết quả vào đường dẫn đầu ra.
4. Trả về bản tóm tắt ngắn gọn (tệp đã tạo/cập nhật, các quyết định chính, vấn đề).
```

Sub-agent nhận toàn bộ ngữ cảnh cần thiết được nhúng trong prompt. Các biến được phân giải trước khi gửi prompt, nên sub-agent làm việc với đường dẫn và giá trị cụ thể, không phải các placeholder biến.

### Ví dụ thực tế: Code Review Orchestrator

Ví dụ về một orchestrator đơn giản kiểm tra code qua nhiều agent chuyên biệt:

1) Xác định ngữ cảnh chung:

- `repositoryName`, `prNumber`
- `basePath` (ví dụ: `projects/${repositoryName}/pr-${prNumber}`)

2) Gọi tuần tự các agent chuyên biệt (mỗi agent tự đọc đặc tả `.agent.md` của mình):

```text
Step 1: Security Review
Agent: security-reviewer
Spec: .github/agents/security-reviewer.agent.md
Context: repositoryName=${repositoryName}, prNumber=${prNumber}, basePath=projects/${repositoryName}/pr-${prNumber}
Output: projects/${repositoryName}/pr-${prNumber}/security-review.md

Step 2: Test Coverage
Agent: test-coverage
Spec: .github/agents/test-coverage.agent.md
Context: repositoryName=${repositoryName}, prNumber=${prNumber}, basePath=projects/${repositoryName}/pr-${prNumber}
Output: projects/${repositoryName}/pr-${prNumber}/coverage-report.md

Step 3: Aggregate
Agent: review-aggregator
Spec: .github/agents/review-aggregator.agent.md
Context: repositoryName=${repositoryName}, prNumber=${prNumber}, basePath=projects/${repositoryName}/pr-${prNumber}
Output: projects/${repositoryName}/pr-${prNumber}/final-review.md
```

#### Ví dụ: Điều phối bước có điều kiện (Code Review)

Ví dụ này cho thấy một orchestration hoàn chỉnh hơn với **pre-flight check**, **các bước có điều kiện** và hành vi **bắt buộc vs tùy chọn**.

**Tham số động (đầu vào):**

- `repositoryName`, `prNumber`
- `basePath` (ví dụ: `projects/${repositoryName}/pr-${prNumber}`)
- `logFile` (ví dụ: `${basePath}/.review-log.md`)

**Pre-flight check (khuyến nghị):**

- Xác minh các thư mục/tệp mong đợi tồn tại (ví dụ: `${basePath}/changes/`, `${basePath}/reports/`).
- Phát hiện các đặc điểm tổng quan ảnh hưởng đến điều kiện kích hoạt bước (ví dụ: ngôn ngữ repo, sự hiện diện của `package.json`, `pom.xml`, `requirements.txt`, thư mục test).
- Ghi log các phát hiện một lần ở đầu.

**Điều kiện kích hoạt bước:**

| Bước                   | Trạng thái         | Điều kiện kích hoạt                                                   | Khi thất bại   |
| ---------------------- | ------------------ | --------------------------------------------------------------------- | -------------- |
| 1: Security Review     | **Bắt buộc** | Luôn chạy                                                             | Dừng pipeline  |
| 2: Dependency Audit    | Tùy chọn           | Nếu có tệp manifest phụ thuộc (`package.json`, `pom.xml`, v.v.) | Tiếp tục       |
| 3: Test Coverage Check | Tùy chọn           | Nếu có project/tệp test                                               | Tiếp tục       |
| 4: Performance Checks  | Tùy chọn           | Nếu code nhạy cảm về hiệu năng thay đổi HOẶC có cấu hình perf         | Tiếp tục       |
| 5: Aggregate & Verdict | **Bắt buộc** | Luôn chạy nếu Bước 1 đã hoàn thành                                    | Dừng pipeline  |

**Luồng thực thi (ngôn ngữ tự nhiên):**

1. Khởi tạo `basePath` và tạo/cập nhật `logFile`.
2. Chạy pre-flight check và ghi lại kết quả.
3. Thực thi tuần tự Bước 1 → N.
4. Với mỗi bước:

- Nếu điều kiện kích hoạt sai: đánh dấu **SKIPPED** và tiếp tục.
- Ngược lại: gọi sub-agent bằng wrapper prompt và thu thập bản tóm tắt của nó.
- Đánh dấu **SUCCESS** hoặc **FAILED**.
- Nếu bước **Bắt buộc** và thất bại: dừng pipeline và ghi bản tóm tắt lỗi.

5. Kết thúc bằng phần tóm tắt cuối cùng (trạng thái tổng thể, artifact, hành động tiếp theo).

**Prompt gọi sub-agent (ví dụ):**

```text
Giai đoạn này phải được thực hiện bởi agent "security-reviewer" được định nghĩa trong ".github/agents/security-reviewer.agent.md".

QUAN TRỌNG:
- Đọc và áp dụng toàn bộ đặc tả .agent.md.
- Làm việc trên repository "${repositoryName}" PR "${prNumber}".
- Base path: "${basePath}".

Nhiệm vụ:
1. Review các thay đổi trong "${basePath}/changes/".
2. Ghi các phát hiện vào "${basePath}/reports/security-review.md".
3. Trả về bản tóm tắt ngắn gồm: các phát hiện nghiêm trọng, cách sửa đề xuất, các tệp đã tạo/sửa.
```

**Định dạng log (ví dụ):**

```markdown
## Step 2: Dependency Audit
**Status:** ✅ SUCCESS / ⚠️ SKIPPED / ❌ FAILED
**Trigger:** package.json present
**Started:** 2026-01-16T10:30:15Z
**Completed:** 2026-01-16T10:31:05Z
**Duration:** 00:00:50
**Artifacts:** reports/dependency-audit.md
**Summary:** [tóm tắt ngắn của agent]
```

Mẫu này áp dụng cho mọi kịch bản điều phối: trích xuất biến, gọi sub-agent với ngữ cảnh rõ ràng, chờ kết quả.

### Thực hành tốt nhất về biến

#### 1. **Tài liệu rõ ràng**

Luôn ghi lại các biến mong đợi:

```markdown
## Biến bắt buộc
- **projectName**: Tên của dự án (string, bắt buộc)
- **basePath**: Thư mục gốc chứa các tệp dự án (path, bắt buộc)

## Biến tùy chọn
- **mode**: Chế độ xử lý - quick/standard/detailed (enum, mặc định: standard)
- **outputFormat**: Định dạng đầu ra - markdown/json/html (enum, mặc định: markdown)

## Biến dẫn xuất
- **outputDir**: Tự động đặt thành ${basePath}/output
- **logFile**: Tự động đặt thành ${basePath}/.log.md
```

#### 2. **Đặt tên nhất quán**

Dùng quy ước đặt tên biến nhất quán:

```javascript
// Tốt: Đặt tên rõ ràng, mang tính mô tả
const variables = {
  projectName,          // Dự án cần làm việc
  basePath,            // Nơi chứa các tệp dự án
  outputDirectory,     // Nơi lưu kết quả
  processingMode,      // Cách xử lý (mức độ chi tiết)
  configurationPath    // Nơi chứa các tệp cấu hình
};

// Nên tránh: Mơ hồ hoặc không nhất quán
const bad_variables = {
  name,     // Quá chung chung
  path,     // Không rõ đường dẫn nào
  mode,     // Quá ngắn
  config    // Quá mơ hồ
};
```

#### 3. **Xác thực và ràng buộc**

Ghi lại các giá trị hợp lệ và ràng buộc:

```markdown
## Ràng buộc biến

**projectName**:
- Kiểu: string (cho phép chữ và số, dấu gạch ngang, gạch dưới)
- Độ dài: 1-100 ký tự
- Bắt buộc: có
- Mẫu: `/^[a-zA-Z0-9_-]+$/`

**processingMode**:
- Kiểu: enum
- Giá trị hợp lệ: "quick" (< 5 phút), "standard" (5-15 phút), "detailed" (15+ phút)
- Mặc định: "standard"
- Bắt buộc: không
```

## Cấu hình MCP server (chỉ Organization/Enterprise)

MCP server mở rộng khả năng của agent bằng các công cụ bổ sung. Chỉ được hỗ trợ cho agent cấp organization và enterprise.

### Định dạng cấu hình

```yaml
---
name: my-custom-agent
description: 'Agent tích hợp MCP'
tools: ['read', 'edit', 'custom-mcp/tool-1']
mcp-servers:
  custom-mcp:
    type: 'local'
    command: 'some-command'
    args: ['--arg1', '--arg2']
    tools: ["*"]
    env:
      ENV_VAR_NAME: ${{ secrets.API_KEY }}
---
```

### Thuộc tính MCP server

- **type**: Loại server (`'local'` hoặc `'stdio'`)
- **command**: Lệnh để khởi động MCP server
- **args**: Mảng các đối số của lệnh
- **tools**: Các công cụ cần bật từ server này (`["*"]` cho tất cả)
- **env**: Biến môi trường (hỗ trợ secrets)

### Biến môi trường và secrets

Secrets phải được cấu hình trong cài đặt repository, trong môi trường "copilot".

**Cú pháp được hỗ trợ**:

```yaml
env:
  # Chỉ biến môi trường
  VAR_NAME: COPILOT_MCP_ENV_VAR_VALUE

  # Biến kèm header
  VAR_NAME: $COPILOT_MCP_ENV_VAR_VALUE
  VAR_NAME: ${COPILOT_MCP_ENV_VAR_VALUE}

  # Kiểu GitHub Actions (chỉ YAML)
  VAR_NAME: ${{ secrets.COPILOT_MCP_ENV_VAR_VALUE }}
  VAR_NAME: ${{ var.COPILOT_MCP_ENV_VAR_VALUE }}
```

## Tổ chức và đặt tên tệp

### Agent cấp repository

- Vị trí: `.github/agents/`
- Phạm vi: Chỉ khả dụng trong repository cụ thể
- Truy cập: Dùng các MCP server được cấu hình ở cấp repository

### Agent cấp Organization/Enterprise

- Vị trí: `.github-private/agents/` (sau đó chuyển vào thư mục gốc `agents/`)
- Phạm vi: Khả dụng trong tất cả repository của org/enterprise
- Truy cập: Có thể cấu hình MCP server riêng

### Quy ước đặt tên

- Dùng chữ thường nối bằng dấu gạch ngang: `test-specialist.agent.md`
- Tên nên phản ánh mục đích của agent
- Tên tệp trở thành tên agent mặc định (nếu không chỉ định `name`)
- Ký tự được phép: `.`, `-`, `_`, `a-z`, `A-Z`, `0-9`

## Xử lý và hành vi của agent

### Phiên bản

- Dựa trên Git commit SHA của tệp agent
- Tạo branch/tag cho các phiên bản agent khác nhau
- Được khởi tạo bằng phiên bản mới nhất của repository/branch
- Các tương tác trên PR dùng cùng phiên bản agent để đảm bảo nhất quán

### Xung đột tên

Mức ưu tiên (cao đến thấp):

1. Agent cấp repository
2. Agent cấp organization
3. Agent cấp enterprise

Cấu hình ở cấp thấp hơn ghi đè cấu hình ở cấp cao hơn có cùng tên.

### Xử lý công cụ

- Danh sách `tools` lọc các công cụ khả dụng (tích hợp sẵn và MCP)
- Không chỉ định tools = bật tất cả công cụ
- Danh sách rỗng (`[]`) = tắt tất cả công cụ
- Danh sách cụ thể = chỉ bật các công cụ đó
- Tên công cụ không nhận diện được sẽ bị bỏ qua (cho phép các công cụ riêng của từng môi trường)

### Thứ tự xử lý MCP server

1. MCP server có sẵn (ví dụ: GitHub MCP)
2. Cấu hình MCP của custom agent (chỉ org/enterprise)
3. Cấu hình MCP cấp repository

Mỗi cấp có thể ghi đè cài đặt từ các cấp trước.

## Checklist tạo agent

### Frontmatter

- [ ] Có trường `description` và mô tả rõ ràng (50-150 ký tự)
- [ ] `description` được đặt trong dấu nháy đơn
- [ ] Đã chỉ định `name` (tùy chọn nhưng khuyến nghị)
- [ ] `tools` được cấu hình phù hợp (hoặc cố ý bỏ qua)
- [ ] Đã chỉ định `model` để có hiệu năng tối ưu
- [ ] Đặt `target` nếu dành riêng cho môi trường
- [ ] Dùng `user-invocable: false` để ẩn khỏi danh sách chọn nhưng vẫn cho phép gọi subagent
- [ ] Dùng `disable-model-invocation: true` để ngăn gọi subagent nhưng vẫn hiển thị trong danh sách chọn

### Nội dung prompt

- [ ] Đã xác định rõ danh tính và vai trò của agent
- [ ] Liệt kê tường minh các trách nhiệm cốt lõi
- [ ] Giải thích cách tiếp cận và phương pháp
- [ ] Chỉ định hướng dẫn và ràng buộc
- [ ] Ghi lại kỳ vọng đầu ra
- [ ] Cung cấp ví dụ khi hữu ích
- [ ] Chỉ dẫn cụ thể và có tính hành động
- [ ] Phạm vi và ranh giới được xác định rõ
- [ ] Tổng nội dung dưới 30.000 ký tự

### Cấu trúc tệp

- [ ] Tên tệp tuân theo quy ước chữ thường nối bằng dấu gạch ngang
- [ ] Tệp đặt đúng thư mục (`.github/agents/` hoặc `agents/`)
- [ ] Tên tệp chỉ dùng các ký tự được phép
- [ ] Phần mở rộng tệp là `.agent.md`

### Đảm bảo chất lượng

- [ ] Mục đích của agent là duy nhất, không trùng lặp
- [ ] Công cụ tối thiểu và cần thiết
- [ ] Chỉ dẫn rõ ràng và không mơ hồ
- [ ] Agent đã được kiểm thử với các tác vụ đại diện
- [ ] Các tham chiếu tài liệu còn cập nhật
- [ ] Đã xử lý các cân nhắc về bảo mật (nếu áp dụng)

## Các mẫu agent phổ biến

### Testing Specialist

**Mục đích**: Tập trung vào độ phủ và chất lượng kiểm thử
**Công cụ**: Tất cả công cụ (để tạo test toàn diện)
**Cách tiếp cận**: Phân tích, xác định lỗ hổng, viết test, tránh thay đổi code production

### Implementation Planner

**Mục đích**: Tạo kế hoạch kỹ thuật và đặc tả chi tiết
**Công cụ**: Giới hạn ở `['read', 'search', 'edit']`
**Cách tiếp cận**: Phân tích yêu cầu, tạo tài liệu, tránh triển khai

### Code Reviewer

**Mục đích**: Review chất lượng code và đưa ra phản hồi
**Công cụ**: Chỉ `['read', 'search']`
**Cách tiếp cận**: Phân tích, đề xuất cải tiến, không sửa trực tiếp

### Refactoring Specialist

**Mục đích**: Cải thiện cấu trúc code và khả năng bảo trì
**Công cụ**: `['read', 'search', 'edit']`
**Cách tiếp cận**: Phân tích các pattern, đề xuất refactoring, triển khai an toàn

### Security Auditor

**Mục đích**: Xác định các vấn đề và lỗ hổng bảo mật
**Công cụ**: `['read', 'search', 'web']`
**Cách tiếp cận**: Quét code, đối chiếu với OWASP, báo cáo các phát hiện

## Các lỗi thường gặp cần tránh

### Lỗi frontmatter

- ❌ Thiếu trường `description`
- ❌ Description không được đặt trong dấu nháy
- ❌ Tên công cụ không hợp lệ mà không kiểm tra tài liệu
- ❌ Cú pháp YAML sai (thụt lề, dấu nháy)

### Vấn đề cấu hình công cụ

- ❌ Cấp quyền truy cập công cụ quá mức không cần thiết
- ❌ Thiếu các công cụ cần thiết cho mục đích của agent
- ❌ Không dùng alias công cụ một cách nhất quán
- ❌ Quên namespace của MCP server (`server-name/tool`)

### Vấn đề về nội dung prompt

- ❌ Chỉ dẫn mơ hồ, không rõ ràng
- ❌ Hướng dẫn xung đột hoặc mâu thuẫn
- ❌ Thiếu định nghĩa phạm vi rõ ràng
- ❌ Thiếu kỳ vọng đầu ra
- ❌ Chỉ dẫn quá dài dòng (vượt giới hạn ký tự)
- ❌ Không có ví dụ hoặc ngữ cảnh cho tác vụ phức tạp

### Vấn đề về tổ chức

- ❌ Tên tệp không phản ánh mục đích của agent
- ❌ Sai thư mục (nhầm cấp repo với cấp org)
- ❌ Dùng khoảng trắng hoặc ký tự đặc biệt trong tên tệp
- ❌ Tên agent trùng lặp gây xung đột

## Kiểm thử và xác thực

### Kiểm thử thủ công

1. Tạo tệp agent với frontmatter đúng
2. Tải lại VS Code hoặc làm mới GitHub.com
3. Chọn agent từ danh sách thả xuống trong Copilot Chat
4. Kiểm thử với các truy vấn đại diện của người dùng
5. Xác minh quyền truy cập công cụ hoạt động như mong đợi
6. Xác nhận đầu ra đáp ứng kỳ vọng

### Kiểm thử tích hợp

- Kiểm thử agent với các loại tệp khác nhau trong phạm vi
- Xác minh kết nối MCP server (nếu đã cấu hình)
- Kiểm tra hành vi của agent khi thiếu ngữ cảnh
- Kiểm thử xử lý lỗi và các trường hợp biên
- Xác thực việc chuyển đổi agent và handoffs

### Kiểm tra chất lượng

- Đối chiếu với checklist tạo agent
- Rà soát theo danh sách lỗi thường gặp
- So sánh với các agent mẫu trong repository
- Nhờ đồng nghiệp review với các agent phức tạp
- Ghi lại mọi yêu cầu cấu hình đặc biệt

## Tài nguyên bổ sung

### Tài liệu chính thức

- [Creating Custom Agents](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-custom-agents)
- [Custom Agents Configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration)
- [Custom Agents in VS Code](https://code.visualstudio.com/docs/copilot/customization/custom-agents)
- [MCP Integration](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/extend-coding-agent-with-mcp)

### Tài nguyên cộng đồng

- [Awesome Copilot Agents Collection](https://github.com/github/awesome-copilot/tree/main/agents)
- [Customization Library Examples](https://docs.github.com/en/copilot/tutorials/customization-library/custom-agents)
- [Your First Custom Agent Tutorial](https://docs.github.com/en/copilot/tutorials/customization-library/custom-agents/your-first-custom-agent)

### Tệp liên quan

- [Prompt Files Guidelines](./prompt.instructions.md) - Để tạo các tệp prompt
- [Instructions Guidelines](./instructions.instructions.md) - Để tạo các tệp instructions

## Ghi chú tương thích phiên bản

### GitHub.com (Coding Agent)

- ✅ Hỗ trợ đầy đủ mọi thuộc tính frontmatter chuẩn
- ✅ Agent cấp repository và cấp org/enterprise
- ✅ Cấu hình MCP server (org/enterprise)
- ❌ Không hỗ trợ các thuộc tính `model`, `argument-hint`, `handoffs`

### VS Code / JetBrains / Eclipse / Xcode

- ✅ Hỗ trợ thuộc tính `model` để chọn mô hình AI
- ✅ Hỗ trợ các thuộc tính `argument-hint` và `handoffs`
- ✅ Agent cấp user profile và workspace
- ❌ Không thể cấu hình MCP server ở cấp repository
- ⚠️ Một số thuộc tính có thể hoạt động khác đi

Khi tạo agent cho nhiều môi trường, hãy tập trung vào các thuộc tính chung và kiểm thử trên mọi môi trường đích. Dùng thuộc tính `target` để tạo agent riêng cho từng môi trường khi cần.
