---
name: ui-screenshots
description: 'Chụp ảnh màn hình ứng dụng web trong quá trình phát triển bằng Playwright và PIL. Hỗ trợ chụp toàn trang, chụp các trạng thái tương tác, và quy trình lặp lại thao tác cắt ảnh để tránh phải chụp lại chậm chạp.'
---

# UI Screenshots (Chụp ảnh màn hình giao diện)

Chụp ảnh màn hình ứng dụng web và giao diện đồ họa trong quá trình phát triển để ghi lại các thay đổi về hình ảnh.

## Khi nào dùng skill này

Dùng skill này khi bạn cần:

- Chụp trạng thái hiện tại của một ứng dụng web đang chạy
- Ghi lại giao diện trước và sau khi thay đổi code
- Chụp các trạng thái tương tác (tooltip, hover, phần tử được chọn)
- Chụp các phần cụ thể của trang mà không cần chụp lại

## Điều kiện tiên quyết

```bash
pip install playwright Pillow -q
playwright install chromium
```

## Quy trình cốt lõi

### 1. Chụp ảnh toàn trang dạng thô (raw)

```python
from playwright.async_api import async_playwright

async def capture(url="http://localhost:3000", out="screenshot-raw.png", width=1400, height=5000):
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": width, "height": height})
        await page.goto(url, wait_until="networkidle")
        await page.wait_for_timeout(4000)  # chờ biểu đồ/hiệu ứng render xong
        await page.screenshot(path=out, full_page=True)
        await browser.close()
```

- Dùng viewport **cao** (height=5000) để trang render toàn bộ nội dung mà không cần cuộn
- `wait_until="networkidle"` + `wait_for_timeout(4000)` đảm bảo các biểu đồ bất đồng bộ đã tải xong
- `full_page=True` chụp toàn bộ nội dung có thể cuộn của trang

### 2. Xem ảnh thô, sau đó cắt bằng PIL

**KHÔNG cố cắt ảnh hoàn hảo bằng tham số `clip` của Playwright.** Tham số này không đáng tin cậy với ảnh chụp toàn trang.

```python
from PIL import Image

img = Image.open("screenshot-raw.png")
cropped = img.crop((left, top, right, bottom))  # điều chỉnh dựa trên những gì bạn thấy
cropped.save("screenshot-final.png")
```

1. Chụp ảnh thô
2. Xem ảnh để biết vị trí pixel thực tế
3. Cắt bằng PIL dựa trên những gì bạn thấy
4. Xem kết quả — nếu chưa đúng, cắt lại (tức thì, không cần chụp lại)

### 3. Lặp lại việc cắt, không lặp lại việc chụp

- Chụp lại rất chậm (khởi động trình duyệt + tải trang + chờ render)
- Cắt lại là tức thì (chỉ cần PIL)
- Chỉ cần một ảnh thô tốt, rồi cắt thành bao nhiêu kiểu cũng được

### 4. Trạng thái tương tác

```python
element = page.locator("selector").first
await element.hover()
await page.wait_for_timeout(1000)  # chờ tooltip xuất hiện
await page.screenshot(path="screenshot-hover.png", full_page=True)
```

Để chụp trạng thái "được chọn" mà không có hiệu ứng hover, hãy di chuột ra chỗ khác sau khi click:

```python
await element.click()
await page.mouse.move(300, 300)  # di chuột đi để hover không hiển thị
await page.wait_for_timeout(500)
await page.screenshot(path="screenshot-selected.png", full_page=True)
```

### 5. Chụp theo từng phần

Cắt các phần khác nhau từ một ảnh chụp toàn trang:

```python
img.crop((0, 200, 920, 900)).save("screenshot-header.png")
img.crop((0, 900, 920, 1600)).save("screenshot-main.png")
```

## Nguyên tắc

1. **Luôn chụp trạng thái TRƯỚC khi thay đổi bất kỳ thứ gì** — nếu quên, bạn phải revert code để có ảnh "trước"
2. **Cặp ảnh trước/sau phải dùng cùng chiều rộng viewport và cùng vùng cắt** — nếu không, việc so sánh vô nghĩa
3. **Để lấy ảnh "trước" sau khi đã sửa code**: dùng `git checkout HEAD~1 -- <files>` để revert, chụp ảnh, rồi `git checkout HEAD -- <files>` để khôi phục
4. **Với các trạng thái tương tác**: chụp cả trước VÀ sau cho từng trạng thái — đừng cho rằng ảnh "trước" ở trạng thái bình thường đã đủ cho mọi trường hợp
5. **Dùng `device_scale_factor=1`** trong Playwright để ép pixel 1x, giúp ảnh chụp khớp với những gì người dùng thấy ở mức zoom 100%
6. **Biểu đồ cần thêm thời gian chờ** — Plotly, D3, v.v. render bất đồng bộ; tối thiểu 4 giây sau networkidle
7. **Viewport hẹp làm lộ lỗi render** — một số lỗi viền/căn chỉnh chỉ xuất hiện ở những độ rộng cụ thể

## Chụp ảnh ứng dụng không phải web

Dành cho ứng dụng desktop (VS, WPF, WinForms, ứng dụng console, terminal) mà Playwright không với tới được.

### mss + ctypes (khuyến nghị cho cửa sổ desktop)

Tìm cửa sổ theo tiêu đề qua Win32 API, chụp vùng của nó bằng `mss`. Đã thử nghiệm, khoảng ~33ms mỗi lần chụp.

```python
import ctypes
from ctypes import c_int, Structure, byref, windll
import mss
from PIL import Image

user32 = windll.user32

def find_window(title_contains):
    """Find visible windows matching a title substring."""
    results = []
    WNDENUMPROC = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_void_p, ctypes.c_void_p)
    def cb(hwnd, _):
        if user32.IsWindowVisible(hwnd):
            buf = ctypes.create_unicode_buffer(256)
            user32.GetWindowTextW(hwnd, buf, 256)
            if title_contains.lower() in buf.value.lower():
                results.append((hwnd, buf.value))
        return True
    user32.EnumWindows(WNDENUMPROC(cb), 0)
    return results

def capture_window(title_contains, output_path):
    """Capture a window by title substring."""
    windows = find_window(title_contains)
    if not windows:
        raise ValueError(f"No window matching '{title_contains}'")
    hwnd = windows[0][0]

    class RECT(Structure):
        _fields_ = [('left', c_int), ('top', c_int), ('right', c_int), ('bottom', c_int)]
    rect = RECT()
    user32.GetWindowRect(hwnd, byref(rect))
    w, h = rect.right - rect.left, rect.bottom - rect.top

    with mss.mss() as sct:
        shot = sct.grab({'left': rect.left, 'top': rect.top, 'width': w, 'height': h})
        img = Image.frombytes('RGB', shot.size, shot.rgb)
        img.save(output_path)
        return img

# Usage:
capture_window('Visual Studio Code', 'vscode-capture.png')
```

**Điều kiện tiên quyết:** `pip install mss pillow`
**Hạn chế:** Cửa sổ phải hiển thị (không bị che bởi cửa sổ khác hoặc bị thu nhỏ).

### Ứng dụng Electron (VS Code, v.v.)

**Chỉ dùng Playwright Node.js** — Playwright Python không có API `electron`. Ảnh được chụp qua CDP (Chrome DevTools Protocol), không lấy từ màn hình — hoạt động cả khi cửa sổ bị thu nhỏ.

```javascript
const { _electron: electron } = require('playwright');
const app = await electron.launch({
    executablePath: 'C:\\Program Files\\Microsoft VS Code\\Code.exe',
    args: ['--new-window', '--disable-extensions', '--user-data-dir=' + tmpDir]
});
const window = await app.firstWindow();
await window.waitForLoadState('domcontentloaded');

// Minimize immediately — captures still work via CDP
await app.evaluate(({ BrowserWindow }) => {
    BrowserWindow.getAllWindows()[0].minimize();
});

await window.screenshot({ path: 'capture.png' }); // works while minimized!
await app.close();
```

**Quan trọng**: Bắt buộc phải có `--user-data-dir=<temp>`, nếu không VS Code sẽ chuyển giao cho phiên bản đang chạy và tiến trình vừa khởi chạy sẽ thoát ngay lập tức.

### Cây quyết định

| Tình huống | Công cụ | Ghi chú |
|---|---|---|
| Ứng dụng web (localhost) | Playwright | Đã được kiểm chứng, truy cập đầy đủ DOM |
| Ứng dụng Electron (VS Code) | Playwright Electron (Node.js) | Hoạt động khi thu nhỏ nhờ CDP |
| Ứng dụng desktop, cửa sổ hiển thị | mss + ctypes (tìm theo tiêu đề) | ~33ms mỗi lần chụp |
| Ứng dụng desktop, bị cửa sổ khác che | Windows Graphics Capture API | Cài đặt phức tạp, Win10 1903+ |
| Chụp nhanh toàn màn hình | mss | ~68ms |

## Hạn chế

- Chụp web yêu cầu ứng dụng đang chạy cục bộ hoặc URL có thể truy cập được
- Chụp desktop (mss) yêu cầu cửa sổ phải hiển thị và không bị che
- Chụp Electron yêu cầu Playwright Node.js (không phải Python)
- Một số SPA render phía client nặng có thể cần logic chờ tùy chỉnh ngoài networkidle
