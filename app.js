/**
 * HỆ THỐNG LOGIC PHẦN MỀM THEO DÕI DỌC G-PICS v2.0
 */

// Định nghĩa cấu trúc danh mục câu hỏi lẻ
const cciDiseases = [
    { id: "c01", name: "Nhồi máu cơ tim", score: 1 }, { id: "c02", name: "Suy tim sung huyết", score: 1 },
    { id: "c03", name: "Bệnh mạch ngoại biên / TBMN", score: 1 }, { id: "c04", name: "Tai biến mạch não di chứng", score: 1 },
    { id: "c05", name: "Sa sút trí tuệ (Dementia)", score: 1 }, { id: "c06", name: "Bệnh phổi mạn tính (COPD)", score: 1 },
    { id: "c07", name: "Bệnh mô liên kết", score: 1 }, { id: "c08", name: "Loét dạ dày tá tràng", score: 1 },
    { id: "c09", name: "Bệnh gan nhẹ", score: 1 }, { id: "c10", name: "Đái tháo đường không biến chứng", score: 1 },
    { id: "c11", name: "Đái tháo đường biến chứng tạng", score: 2 }, { id: "c12", name: "Liệt nửa người", score: 2 },
    { id: "c13", name: "Bệnh thận mạn tính nặng", score: 2 }, { id: "c14", name: "U đặc ác tính chưa di căn", score: 2 },
    { id: "c15", name: "Bệnh bạch cầu (Leukemia)", score: 2 }, { id: "c16", name: "U lymphoma ác tính", score: 2 },
    { id: "c17", name: "Bệnh gan trung bình/nặng", score: 3 }, { id: "c18", name: "U đặc ác tính di căn xa", score: 6 },
    { id: "c19", name: "Hội chứng AIDS", score: 6 }
];

const barthelItems = [
    { id: "b01", name: "Ăn uống", options: [{v:10, t:"Tự ăn độc lập"}, {v:5, t:"Cần trợ giúp"}, {v:0, t:"Phụ thuộc"}] },
    { id: "b02", name: "Tắm rửa", options: [{v:5, t:"Tự tắm hoàn toàn"}, {v:0, t:"Phụ thuộc"}] },
    { id: "b03", name: "Vệ sinh cá nhân", options: [{v:5, t:"Tự làm được"}, {v:0, t:"Phụ thuộc"}] },
    { id: "b04", name: "Mặc quần áo", options: [{v:10, t:"Tự mặc hoàn toàn"}, {v:5, t:"Cần trợ giúp 50%"}, {v:0, t:"Phụ thuộc"}] },
    { id: "b05", name: "Kiểm soát đại tiện", options: [{v:10, t:"Tự chủ hoàn toàn"}, {v:5, t:"Thỉnh thoảng mất tự chủ"}, {v:0, t:"Mất tự chủ hoàn toàn"}] },
    { id: "b06", name: "Kiểm soát tiểu tiện", options: [{v:10, t:"Tự chủ hoàn toàn"}, {v:5, t:"Thỉnh thoảng mất tự chủ"}, {v:0, t:"Mất tự chủ/Sonde"}] },
    { id: "b07", name: "Đi vệ sinh", options: [{v:10, t:"Tự lập hoàn toàn"}, {v:5, t:"Cần trợ giúp"}, {v:0, t:"Phụ thuộc"}] },
    { id: "b08", name: "Di chuyển giường-ghế", options: [{v:15, t:"Độc lập hoàn toàn"}, {v:10, t:"Giám sát/nhắc nhở"}, {v:5, t:"Cần giúp nhiều"}, {v:0, t:"Không thể"}] },
    { id: "b09", name: "Đi lại mặt phẳng", options: [{v:15, t:"Tự đi xa ≥50m"}, {v:10, t:"Cần dụng cụ/người hỗ trợ"}, {v:5, t:"Tự lăn xe wheelchair"}, {v:0, t:"Bất động"}] },
    { id: "b10", name: "Lên xuống cầu thang", options: [{v:10, t:"Tự đi độc lập"}, {v:5, t:"Cần hỗ trợ"}, {v:0, t:"Không thể"}] }
];

const mrcMuscleGroups = [
    { id: "m01", name: "Dang khớp vai — C5" }, { id: "m02", name: "Gập khuỷu tay — C5, C6" },
    { id: "m03", name: "Duỗi cổ tay — C6, C7" }, { id: "m04", name: "Gập khớp háng — L1, L2" },
    { id: "m05", name: "Duỗi khớp gối — L3, L4" }, { id: "m06", name: "Gập mu bàn chân — L4, L5" }
];

const mocaDomains = [
    { id: "mo1", name: "Chức năng điều hành", max: 5 }, { id: "mo2", name: "Định danh động vật", max: 3 },
    { id: "mo3", name: "Chú ý và tập trung", max: 6 }, { id: "mo4", name: "Ngôn ngữ", max: 3 },
    { id: "mo5", name: "Trừu tượng hóa", max: 2 }, { id: "mo6", name: "Nhắc lại trì hoãn", max: 5 },
    { id: "mo7", name: "Định hướng", max: 6 }
];

// Các thang đo Tâm thần bổ sung từ T1-T4[cite: 1]
const gad7Questions = [
    "Cảm thấy căng thẳng, lo lắng hoặc bứt rứt", "Không kiểm soát được nỗi lo lắng",
    "Lo lắng quá mức về nhiều việc khác nhau", "Khó thư giãn",
    "Bứt rứt đến mức khó ngồi yên", "Dễ khó chịu hoặc dễ nổi cáu",
    "Sợ hãi như thể điều gì đó khủng khiếp sắp xảy ra"
];

const gds15Questions = [
    { text: "Ông/bà có hài lòng với cuộc sống của mình không?", rev: true },
    { text: "Ông/bà có từ bỏ nhiều hoạt động và sở thích không?", rev: false },
    { text: "Ông/bà có cảm thấy cuộc sống trống rỗng không?", rev: false },
    { text: "Ông/bà có thường cảm thấy buồn chán không?", rev: false },
    { text: "Ông/bà có cảm thấy tinh thần tốt trong hầu hết thời gian không?", rev: true },
    { text: "Ông/bà có lo sợ điều gì đó tồi tệ sẽ xảy ra không?", rev: false },
    { text: "Ông/bà có cảm thấy hạnh phúc trong hầu hết thời gian không?", rev: true },
    { text: "Ông/bà có thường cảm thấy mình bất lực không?", rev: false },
    { text: "Ông/bà có thích ở nhà hơn là đi ra ngoài không?", rev: false },
    { text: "Có nhiều vấn đề trí nhớ hơn người khác?", rev: false },
    { text: "Nghĩ rằng thật tuyệt vời khi được sống đến bây giờ?", rev: true },
    { text: "Cảm thấy mình vô dụng trong hoàn cảnh hiện tại?", rev: false },
    { text: "Cảm thấy mình đang tràn đầy năng lượng không?", rev: true },
    { text: "Cảm thấy hoàn cảnh của mình là vô vọng không?", rev: false },
    { text: "Nghĩ hầu hết mọi người đều tốt số hơn mình?", rev: false }
];

const iesrQuestions = [
    "Lời nhắc nhở về sự kiện gợi lại cảm giác về nó", "Gặp khó khăn khi duy trì giấc ngủ",
    "Những thứ khác gợi tôi nhớ đến sự kiện đó", "Tôi cảm thấy khó chịu và tức giận",
    "Cố tránh kích động khi nhớ đến sự kiện", "Tôi nghĩ đến sự kiện khi không muốn",
    "Cảm thấy như thể sự kiện không có thật", "Cảm thấy xa cách, tách biệt với mọi người",
    "Hình ảnh về sự kiện hiện ra trong đầu", "Tôi hay giật mình và dễ bị giật mình",
    "Tôi cố không nghĩ đến sự kiện đó", "Còn nhiều cảm xúc chưa giải thoát nhưng không để ý",
    "Cảm xúc về sự kiện bị tê liệt", "Xử sự/cảm thấy như đang trở lại thời điểm đó",
    "Tôi gặp khó khăn khi ngủ", "Có cảm xúc mãnh liệt khi nhớ đến sự kiện",
    "Tôi cố gắng loại bỏ nó khỏi ký ức", "Tôi gặp khó khăn khi tập trung",
    "Triệu chứng thể chất: đổ mồ hôi, khó thở, buồn nôn", "Tôi có những giấc mơ về sự kiện đó",
    "Tôi cảm thấy cảnh giác và đề phòng", "Tôi cố gắng không nói về sự kiện đó"
];

const eq5dDomains = ["Sự đi lại", "Tự chăm sóc", "Sinh hoạt thường lệ", "Đau / Khó chịu", "Lo lắng / U sầu"];

// KHỞI TẠO ỨNG DỤNG
document.addEventListener("DOMContentLoaded", () => {
    renderStaticFields();
    handleMocDanhGiaChange(); // Cập nhật hiển thị theo mốc
});

function renderStaticFields() {
    // Render CCI
    document.getElementById("cci_container").innerHTML = cciDiseases.map(d => `
        <label class="flex items-center gap-2 p-1.5 bg-white rounded border text-[11px] cursor-pointer hover:bg-gray-50">
            <input type="checkbox" value="${d.score}" class="cci-cb" onchange="calculateAll()">
            <span>${d.name} (+${d.score}đ)</span>
        </label>
    `).join('');

    // Render Barthel
    document.getElementById("barthel_table_body").innerHTML = barthelItems.map(item => `
        <tr>
            <td class="table-td font-medium text-xs text-gray-700">${item.name}</td>
            <td class="table-td">
                <select class="form-input text-xs barthel-select" onchange="calculateAll()">
                    ${item.options.map(o => `<option value="${o.v}">${o.v}đ — ${o.t}</option>`).join('')}
                </select>
            </td>
        </tr>
    `).join('');

    // Render MRC
    document.getElementById("mrc_table_body").innerHTML = mrcMuscleGroups.map((m, idx) => `
        <tr class="border-b">
            <td class="py-1 font-medium text-gray-600">${m.name}</td>
            <td class="py-1 text-center">P: <input type="number" min="0" max="5" value="5" class="w-12 border rounded text-center mrc-score" onchange="calculateAll()"></td>
            <td class="py-1 text-center">T: <input type="number" min="0" max="5" value="5" class="w-12 border rounded text-center mrc-score" onchange="calculateAll()"></td>
        </tr>
    `).join('');

    // Render MoCA
    document.getElementById("moca_fields_container").innerHTML = mocaDomains.map(d => `
        <div>
            <label class="block text-[11px] font-semibold text-gray-600 mb-0.5">${d.name} (Max ${d.max})</label>
            <input type="number" min="0" max="${d.max}" value="0" class="form-input text-xs moca-score" onchange="calculateAll()">
        </div>
    `).join('');

    // Render GAD-7
    document.getElementById("gad7_container").innerHTML = gad7Questions.map((q, i) => `
        <div class="border-b pb-1">
            <p class="font-medium mb-1">${i+1}. ${q}</p>
            <select class="form-input text-xs gad7-score" onchange="calculateAll()">
                <option value="0">0 — Không bao giờ</option><option value="1">1 — Vài ngày</option>
                <option value="2">2 — Hơn nửa số ngày</option><option value="3">3 — Mỗi ngày</option>
            </select>
        </div>
    `).join('');

    // Render GDS-15
    document.getElementById("gds15_container").innerHTML = gds15Questions.map((q, i) => `
        <div class="border-b pb-1 flex justify-between items-center gap-2">
            <p class="font-medium">${i+1}. ${q.text}</p>
            <select class="border rounded p-1 text-xs gds15-score" data-rev="${q.rev}" onchange="calculateAll()">
                <option value="CÓ">CÓ</option><option value="KHÔNG">KHÔNG</option>
            </select>
        </div>
    `).join('');

    // Render IES-R
    document.getElementById("iesr_container").innerHTML = iesrQuestions.map((q, i) => `
        <div class="border-b pb-1">
            <p class="font-medium mb-0.5">${i+1}. ${q}</p>
            <select class="w-full border rounded p-0.5 text-xs iesr-score" onchange="calculateAll()">
                <option value="0">0 — Không bao giờ</option><option value="1">1 — Hiếm khi</option>
                <option value="2">2 — Đôi khi</option><option value="3">3 — Thường xuyên</option>
                <option value="4">4 — Luôn luôn</option>
            </select>
        </div>
    `).join('');

    // Render EQ-5D-5L
    document.getElementById("eq5d_container").innerHTML = eq5dDomains.map((d, i) => `
        <div>
            <label class="form-label font-bold text-teal-900">${d}</label>
            <select class="form-input text-xs eq5d-score" onchange="calculateAll()">
                <option value="1">Mức 1 — Không khó khăn / Không đau / Không lo âu</option>
                <option value="2">Mức 2 — Hơi khó khăn / Hơi đau / Hơi lo âu</option>
                <option value="3">Mức 3 — Khá khó khăn / Khá đau / Khá lo âu</option>
                <option value="4">Mức 4 — Rất khó khăn / Rất đau / Rất lo âu</option>
                <option value="5">Mức 5 — Không thể đi lại / Không tự chăm sóc / Cực kỳ u sầu</option>
            </select>
        </div>
    `).join('');

    // Setup CAM Event listeners
    document.querySelectorAll(".cam-cb").forEach(cb => cb.addEventListener("change", calculateAll));
}

// XỬ LÝ ẨN HIỆN KHI THAY ĐỔI MỐC NGHIÊN CỨU DỌC
function handleMocDanhGiaChange() {
    const moc = document.getElementById("moc_danh_gia").value;
    const khoiLamSangNen = document.getElementById("khoi_lam_sang_nen");
    const khoiTamThan = document.getElementById("khoi_tam_than_pics");

    if (moc === "T0") {
        khoiLamSangNen.classList.remove("hidden"); // Mở khối hành chính lâm sàng hồi sức[cite: 1]
        khoiTamThan.classList.add("hidden");        // T0 chưa làm GAD7, GDS15, IESR[cite: 1]
    } else {
        khoiLamSangNen.classList.add("hidden");     // Khóa ẩn thông tin nền để tập trung theo dõi dọc[cite: 1]
        khoiTamThan.classList.remove("hidden");    // Mở bảng điểm tâm thần nâng cao tại T1-T4[cite: 1]
    }
    calculateAll();
}

// BỘ TÍNH TOÁN ĐIỂM TỔNG TỰ ĐỘNG TOÀN DIỆN
function calculateAll() {
    // 1. Tính CCI
    let cci = 0;
    document.querySelectorAll(".cci-cb:checked").forEach(cb => cci += parseInt(cb.value));
    document.getElementById("cci_total").innerText = cci;

    // 2. Tính Barthel
    let barthel = 0;
    document.querySelectorAll(".barthel-select").forEach(s => barthel += parseInt(s.value));
    document.getElementById("barthel_total").innerText = barthel;

    // 3. Tính MRC
    let mrc = 0;
    document.querySelectorAll(".mrc-score").forEach(input => {
        let v = parseInt(input.value) || 0;
        if(v<0) v=0; if(v>5) v=5; input.value = v;
        mrc += v;
    });
    document.getElementById("mrc_total").innerText = mrc;

    // 4. Tính MoCA
    let moca = 0;
    document.querySelectorAll(".moca-score").forEach(input => moca += (parseInt(input.value) || 0));
    document.getElementById("moca_total").innerText = moca;

    // 5. Tính CAM sàng lọc sảng
    const ca1 = document.getElementById("ca1").checked;
    const ca2 = document.getElementById("ca2").checked;
    const ca3 = document.getElementById("ca3").checked;
    const ca4 = document.getElementById("ca4").checked;
    const isCamPositive = ca1 && ca2 && (ca3 || ca4);
    document.getElementById("cam_result").innerText = isCamPositive ? "DƯƠNG TÍNH (Có Sảng)" : "ÂM TÍNH";

    // 6. Tính GAD-7 (Lo âu)
    let gad7 = 0;
    document.querySelectorAll(".gad7-score").forEach(s => gad7 += parseInt(s.value));
    document.getElementById("gad7_total").innerText = gad7;

    // 7. Tính GDS-15 (Trầm cảm) - Có đảo ngược câu hỏi tính điểm
    let gds15 = 0;
    document.querySelectorAll(".gds15-score").forEach(s => {
        const isYes = s.value === "CÓ";
        const isReverse = s.getAttribute("data-rev") === "true";
        if ((!isReverse && isYes) || (isReverse && !isYes)) {
            gds15 += 1;
        }
    });
    document.getElementById("gds15_total").innerText = gds15;

    // 8. Tính IES-R (PTSD)
    let iesr = 0;
    document.querySelectorAll(".iesr-score").forEach(s => iesr += parseInt(s.value));
    document.getElementById("iesr_total").innerText = iesr;

    // 9. BIỆN LUẬN LÂM SÀNG TỰ ĐỘNG CHẨN ĐOÁN CÁC MIỀN PICS[cite: 1]
    const isMocHauIcu = document.getElementById("moc_danh_gia").value !== "T0";
    
    // Miền thể chất: MRC < 48đ[cite: 1]
    const pPhysical = mrc < 48;
    document.getElementById("status_pics_physical").innerText = pPhysical ? "SUY GIẢM (+)" : "Bình thường";
    document.getElementById("status_pics_physical").className = pPhysical ? "font-bold text-sm mt-1 text-red-500" : "font-bold text-sm mt-1 text-green-400";

    // Miền nhận thức: MoCA < 26đ[cite: 1]
    const pCognitive = moca < 26;
    document.getElementById("status_pics_cognitive").innerText = pCognitive ? "SUY GIẢM (+)" : "Bình thường";
    document.getElementById("status_pics_cognitive").className = pCognitive ? "font-bold text-sm mt-1 text-purple-400" : "font-bold text-sm mt-1 text-green-400";

    // Miền tâm thần (Chỉ tính từ mốc T1-T4): GAD-7 >= 10 hoặc GDS-15 >= 6[cite: 1]
    let pMental = false;
    if (isMocHauIcu) {
        pMental = (gad7 >= 10 || gds15 >= 6 || iesr >= 22);
    }
    document.getElementById("status_pics_mental").innerText = !isMocHauIcu ? "N/A (Chỉ tính từ T1)" : (pMental ? "SUY GIẢM (+)" : "Bình thường");
    document.getElementById("status_pics_mental").className = pMental ? "font-bold text-sm mt-1 text-red-400" : "font-bold text-sm mt-1 text-green-400";

    // Hội chứng PICS tổng thể: Bị suy giảm ít nhất 1 trong các miền[cite: 1]
    const isPicsOverall = pPhysical || pCognitive || (isMocHauIcu && pMental);
    document.getElementById("status_pics_overall").innerText = isPicsOverall ? "MẮC HỘI CHỨNG PICS (+)" : "KHÔNG MẮC PICS";
    document.getElementById("status_pics_overall").className = isPicsOverall ? "text-sm mt-1 text-red-500 font-black bg-white px-1 rounded animate-pulse" : "text-sm mt-1 text-green-400 font-bold";
}

// BỘ XUẤT FILE SỐ LIỆU ĐỒNG NHẤT CHO NGHIÊN CỨU DỌC
document.getElementById("gPicsForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const mocHienTai = document.getElementById("moc_danh_gia").value;
    const maBn = document.getElementById("ma_bn").value;

    const dataSnapshot = {
        ma_bn: maBn,
        moc_theo_doi: mocHienTai,
        ngay_thao_tac: document.getElementById("ngay_thu_thap").value,
        ncv: document.getElementById("nguoi_thu_thap").value,
        hinh_thuc: document.getElementById("hinh_thuc_dg").value,
        diem_tong_ket: {
            barthel: parseInt(document.getElementById("barthel_total").innerText),
            mrc_muscle: parseInt(document.getElementById("mrc_total").innerText),
            moca: parseInt(document.getElementById("moca_total").innerText),
            cam_delirium: document.getElementById("cam_result").innerText,
            gad7_anxiety: parseInt(document.getElementById("gad7_total").innerText),
            gds15_depression: parseInt(document.getElementById("gds15_total").innerText),
            iesr_ptsd: parseInt(document.getElementById("iesr_total").innerText),
            eq_vas: parseInt(document.getElementById("eq_vas").value) || 0
        },
        ket_luan_pics: {
            the_chat: document.getElementById("status_pics_physical").innerText,
            nhan_thuc: document.getElementById("status_pics_cognitive").innerText,
            tam_than: document.getElementById("status_pics_mental").innerText,
            pics_overall: document.getElementById("status_pics_overall").innerText
        }
    };

    // Tải xuống file số liệu định dạng JSON sạch
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataSnapshot, null, 2));
    const a = document.createElement('a');
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `GPICS_MOC_${mocHienTai}_BN_${maBn}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
});

function toggleInput(elem, id, val, inv=false) {
    const t = document.getElementById(id); if(!t) return;
    if((elem.value === val && !inv) || (elem.value !== val && inv)) t.classList.remove('hidden');
    else t.classList.add('hidden');
}

function resetForm() {
    if(confirm("Anh muốn xóa sạch biểu mẫu mốc này?")) {
        document.getElementById("gPicsForm").reset();
        calculateAll();
    }
}