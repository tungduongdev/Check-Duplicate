

function findDuplicates(arr) {
    const seen = new Map();
    const duplicates = new Map();

    for (const item of arr) {
        if (seen.has(item)) {
            const count = seen.get(item) + 1;
            seen.set(item, count);
            duplicates.set(item, count);
        } else {
            seen.set(item, 1);
        }
    }

    return duplicates;
}

function checkDuplicates() {
    const input = document.getElementById('codeInput').value;
    const lines = input.split('\n').map(line => line.trim()).filter(line => line !== '');
    
    if (lines.length === 0) {
        alert('Vui lòng nhập ít nhất một mã!');
        return;
    }

    const duplicatesMap = findDuplicates(lines);
    const totalCodes = lines.length;
    const uniqueCodes = new Set(lines).size;
    const duplicateCodesArray = Array.from(duplicatesMap.keys());

    // Hiển thị thống kê
    document.getElementById('totalCodes').textContent = totalCodes;
    document.getElementById('uniqueCodes').textContent = uniqueCodes;
    document.getElementById('duplicateCount').textContent = duplicateCodesArray.length;

    // Hiển thị kết quả
    const resultsDiv = document.getElementById('results');
    const duplicatesContainer = document.getElementById('duplicatesContainer');
    
    resultsDiv.classList.add('show');

    if (duplicateCodesArray.length === 0) {
        duplicatesContainer.innerHTML = '<div class="no-duplicates">Không có mã nào bị trùng lặp</div>';
    } else {
        let html = '<div class="duplicates-section">';
        html += '<div class="duplicates-title">⚠️ Các mã bị trùng lặp:</div>';
        html += '<div class="duplicates-list">';
        
        duplicateCodesArray.sort().forEach(code => {
            const count = duplicatesMap.get(code);
            html += `<div class="duplicate-item" title="Xuất hiện ${count} lần">${code} (×${count})</div>`;
        });
        
        html += '</div></div>';
        duplicatesContainer.innerHTML = html;
    }

    // Scroll xuống kết quả
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearAll() {
    document.getElementById('codeInput').value = '';
    document.getElementById('results').classList.remove('show');
}
