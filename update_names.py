import json

apple_names = "iPhone 15 Pro Max (1TB/512GB/256GB/128GB), iPhone 15 Pro, iPhone 15 Plus, iPhone 15, iPhone 14 Pro Max, iPhone 14 Pro, iPhone 14 Plus, iPhone 14, iPhone 13 Pro Max, iPhone 13 Pro, iPhone 13, iPhone 13 mini, iPhone 12 Pro Max, iPhone 12 Pro, iPhone 12, iPhone 12 mini, iPhone 11 Pro Max, iPhone 11 Pro, iPhone 11, iPhone SE 2022, iPhone SE 2020, iPhone XS Max, iPhone XS, iPhone XR, iPhone X, iPhone 8 Plus, iPhone 8, iPhone 7 Plus, iPhone 7, iPhone 6s Plus, iPhone 6s, iPhone 6 Plus, iPhone 6, iPhone SE 1st Gen, iPhone 5s, iPhone 5c, iPhone 5, iPhone 4s, iPhone 4, iPhone 3GS, iPhone 3G, iPhone 2G, iPhone 15 Pro Max (Limited Edition), iPhone 14 Pro (Limited), iPhone 13 Pro (Limited), iPhone 12 Pro (Limited), iPhone 11 Pro (Limited), iPhone X (Limited), iPhone 8 (Limited), iPhone 7 (Limited)".split(', ')
samsung_names = "Galaxy S24 Ultra, S24+, S24, S23 Ultra, S23+, S23, S23 FE, S22 Ultra, S22+, S22, S21 Ultra, S21+, S21, S20 Ultra, S20+, S20, Z Fold 5, Z Fold 4, Z Fold 3, Z Fold 2, Z Flip 5, Z Flip 4, Z Flip 3, Z Flip, A55 5G, A54 5G, A35 5G, A34 5G, A25 5G, A24, A15 5G, A15, A05s, A05, M54, M34, M14, Note 20 Ultra, Note 20, Note 10+, Note 10, Note 9, Note 8, S10+, S10, S10e, S9+, S9, S8+, S8".split(', ')
oppo_names = "Find X7 Ultra, X7, X6 Pro, X6, X5 Pro, X5, X3 Pro, N3 Fold, N3 Flip, N2 Fold, N2 Flip, Reno11 Pro 5G, Reno11 5G, Reno11 F, Reno10 Pro+, Reno10 Pro, Reno10, Reno9 Pro+, Reno9 Pro, Reno9, Reno8 Pro, Reno8, Reno8 T, Reno7 Pro, Reno7, Reno6 Pro, Reno6, Reno5 Pro, Reno5, A79 5G, A78, A58, A57, A38, A18, A17, A16, A96, A95, A76, A74, A55, A54, A53, F21 Pro, F19 Pro, F17, K10, K9".split(', ')
realme_names = "GT 5 Pro, GT 5, GT Neo 6 SE, GT Neo 5, GT Neo 3, GT 2 Pro, GT 2, GT Master Edition, 12 Pro+, 12 Pro, 12+, 12, 11 Pro+, 11 Pro, 11, 10 Pro+, 10 Pro, 10, 9 Pro+, 9 Pro, 9, 8 Pro, 8, 7 Pro, 7, 6 Pro, 6, C67, C65, C55, C53, C51, C35, C33, C31, C25, C21, C15, C12, C11, X7 Pro, X50 Pro, V25, V15, Q5 Pro, Q3 Pro, Pad X, Pad, Narzo 60, Narzo 50".split(', ')
vivo_names = "X100 Pro, X100, X90 Pro+, X90 Pro, X90, X80 Pro, X80, X70 Pro+, X70 Pro, X70, V30 Pro, V30, V29e, V29, V27 Pro, V27, V27e, V25 Pro, V25, V23 Pro, V23, V21, V20, S18 Pro, S18, S17, S16, Y36, Y27s, Y27, Y17s, Y16, Y15s, Y12s, Y11, Y02s, Y02, Y22, Y21, Y12, Y30, T2 Pro, T2, T1 Pro, T1, iQOO 12 Pro, iQOO 12, iQOO 11, iQOO 10, iQOO 9, iQOO 8".split(', ')

names_map = {
    1: apple_names,
    2: samsung_names,
    3: oppo_names,
    4: realme_names,
    5: vivo_names
}

pointers = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}

with open('db.json', 'r', encoding='utf-8') as f:
    db = json.load(f)

for product in db.get('products', []):
    cat_id = product.get('categoryId')
    if cat_id in names_map:
        idx = pointers[cat_id]
        if idx < len(names_map[cat_id]):
            product['name'] = names_map[cat_id][idx]
            pointers[cat_id] += 1
        else:
            # If we run out of names, just keep the last name with a counter
            product['name'] = f"{names_map[cat_id][-1]} (Extra {idx - len(names_map[cat_id]) + 1})"
            pointers[cat_id] += 1

with open('db.json', 'w', encoding='utf-8') as f:
    json.dump(db, f, ensure_ascii=False, indent=2)

print("Cập nhật db.json thành công!")
