\"\"\"Gadget Plug supplier import scaffold.

This deliberately does not scrape GeeWiz. Use an authorized API/feed/export or
a supplier-provided CSV. Confirm permission for catalogue text and image reuse.
\"\"\"
import csv
from pathlib import Path

REQUIRED = {"sku", "name", "description", "category", "supplier_cost_zar", "image_url"}

def load_authorized_csv(path: str):
    file_path = Path(path)
    with file_path.open(newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        missing = REQUIRED - set(reader.fieldnames or [])
        if missing:
            raise ValueError(f"Missing required columns: {', '.join(sorted(missing))}")
        rows = []
        for row in reader:
            cost = round(float(row["supplier_cost_zar"]) * 100)
            if cost < 0:
                raise ValueError(f"Negative supplier cost for SKU {row['sku']}")
            rows.append({**row, "supplier_cost_cents": cost})
        return rows

if __name__ == "__main__":
    print("Supplier import adapter ready. Provide an authorized CSV export to import.")
