import http.server
import json
from datetime import datetime
import openpyxl

EXCEL_FILE = "Qattawiya_Store_Orders.xlsx"
PORT = 8000

class DemoHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/api/save":
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length", 0))
        data = json.loads(self.rfile.read(length).decode("utf-8"))
        now = datetime.now().strftime("%Y-%m-%d %H:%M")

        wb = openpyxl.load_workbook(EXCEL_FILE)

        if data.get("kind") == "order":
            ws = wb["سجل الطلبات"]
            # إيجاد أول صف فاضي بناءً على عمود رقم الطلب
            row = 2
            while ws.cell(row=row, column=1).value is not None:
                row += 1

            values = [
                data["id"], now, data["name"], data["phone"], data["itemsText"],
                float(data["sub"]), "توصيل للمنزل" if data["delivery"] else "استلام من المحل",
                data.get("gov", ""), data.get("area", ""), data.get("hood", ""), data.get("street", ""),
                float(data.get("fee", 0)), f"=F{row}+L{row}", data["pay"], "قيد المراجعة", ""
            ]
            for col, val in enumerate(values, 1):
                ws.cell(row=row, column=col, value=val)

        elif data.get("kind") == "service":
            ws = wb["طلبات الصيانة والتجميع"]
            row = 2
            while ws.cell(row=row, column=1).value is not None:
                row += 1

            values = [
                data["id"], now, data["type"], data["name"],
                data["phone"], data["details"], "جديد", ""
            ]
            for col, val in enumerate(values, 1):
                ws.cell(row=row, column=col, value=val)

        wb.save(EXCEL_FILE)

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(b'{"ok":true}')

print(f"Demo running at: http://localhost:{PORT}")
http.server.HTTPServer(("", PORT), DemoHandler).serve_forever()
