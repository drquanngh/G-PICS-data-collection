/**
 * HỆ THỐNG LOGIC PHẦN MỀM THU THẬP G-PICS v1.0
 * Tự động hóa tính toán điểm CCI, Barthel, MRC, MoCA, CAM, NRS-2002
 */

// 1. Cấu hình danh mục dữ liệu bảng điểm nền để sinh tự động giao diện
const cciDiseases = [
    { id: "c01", name: "Nhồi máu cơ tim", score: 1 },
    { id: "c02", name: "Suy tim sung huyết", score: 1 },
    { id: "c03", name: "Bệnh mạch ngoại biên / TBMN thoáng qua", score: 1 },
    { id: "c04", name: "Tai biến mạch não (Có hậu di chứng)", score: 1 },
    { id: "c05", name: "Sa sút trí tuệ (Dementia)", score: 1 },
    { id: "c06", name: "Bệnh phổi mạn tính (COPD)", score: 1 },
    { id: "c07", name: "Bệnh mô liên kết", score: 1 },
    { id: "c08", name: "Loét dạ dày tá tràng", score: 1 },
    { id: "c09", name: "Bệnh gan mức độ nhẹ", score: 1 },
    { id: "c10", name: "Đái tháo đường (Chưa biến chứng tạng)", score: 1 },
    { id: "c11", name: "Đái tháo đường có biến chứng tạng nặng", score: 2 },
    { id: "c12", name: "Liệt nửa người", score: 2 },
    { id: "c13", name: "Bệnh thận mạn tính nặng", score: 2 },
    { id: "c14", name: "U đặc ác tính đơn thuần (Chưa di căn)", score: 2 },
    { id: "c15", name: "Bệnh bạch cầu mạn/cấp (Leukemia)", score: 2 },
    { id: "c16", name: "U lymphoma ác tính", score: 2 },
    { id: "c17", name: "Bệnh gan mức độ trung bình đến nặng", score: 3 },
    { id: "c18", name: "U đặc ác tính đã có di căn xa", score: 6 },
    { id: "c19", name: "Hội chứng AIDS hoàn chỉnh", score: 6 }
];

const barthelItems = [
    { id: "b01", name: "Ăn uống", options: [{v:10, t:"Tự ăn độc lập"}, {v:5, t:"Cần trợ giúp một phần"}, {v:0, t:"Phụ thuộc hoàn toàn"}] },
    { id: "b02", name: "Tắm rửa", options: [{v:5, t:"Tự tắm hoàn toàn"}, {v:0, t:"Phụ thuộc hoàn toàn"}] },
    { id: "b03", name: "Vệ sinh cá nhân (Răng, tóc, mặt)", options: [{v:5, t:"Tự làm được"}, {v:0, t:"Phụ thuộc hoàn toàn"}] },
    { id: "b04", name: "Mặc quần áo", options: [{v:10, t:"Tự mặc, cởi hoàn toàn"}, {v:5, t:"Cần hỗ trợ 50%"}, {v:0, t:"Phụ thuộc hoàn toàn"}] },
    { id: "b05", name: "Kiểm soát đại tiện", options: [{v:10, t:"Tự chủ hoàn toàn"}, {v:5, t:"Thỉnh thoảng mất tự chủ"}, {v:0, t:"Mất tự chủ hoàn toàn"}] },
    { id: "b06", name: "Kiểm soát tiểu tiện", options: [{v:10, t:"Tự chủ hoàn toàn"}, {v:5, t:"Thỉnh thoảng mất tự chủ"}, {v:0, t:"Mất tự chủ hoặc mang sonde"}] },
    { id: "b07", name: "Đi vệ sinh (Sử dụng bồn cầu)", options: [{v:10, t:"Tự lập hoàn toàn"}, {v:5, t:"Cần đỡ/trợ giúp"}, {v:0, t:"Phụ thuộc hoàn toàn"}] },
    { id: "b08", name: "Di chuyển giường – ghế", options: [{v:15, t:"Độc lập hoàn toàn"}, {v:10, t:"Cần giám sát/nhắc nhở"}, {v:5, t:"Ngồi được, cần trợ giúp cơ học"}, {v:0, t:"Liệt hoàn toàn, không ngồi được"}] },
    { id: "b09", name: "Đi lại trên mặt phẳng", options: [{v:15, t:"Tự đi xa ≥50m độc lập"}, {v:10, t:"Cần người đỡ hoặc dụng cụ hỗ trợ"}, {v:5, t:"Tự lăn xe wheelchair xa ≥50m"}, {v:0, t:"Bất động tại giường"}] },
    { id: "b10", name: "Lên xuống cầu thang", options: [{v:10, t:"Tự đi độc lập"}, {v:5, t:"Cần hỗ trợ/dắt tay"}, {v:0, t:"Không thể di chuyển lên xuống"}] }
];

const mrcMuscleGroups = [
    { id: "m01", name: "Dang khớp vai (Abduction) - C5" },
    { id: "m02", name: "Gập khớp khuỷu tay (Flexion) - C5, C6" },
    { id: "m03", name: "Duỗi khớp cổ tay (Extension) - C6, C7" },
    { id: "m04", name: "Gập khớp háng (Flexion) - L1, L2" },
    { id: "m05", name: "Duỗi khớp đầu gối (Extension) - L3, L4" },
    { id: "m06", name: "Gập mu bàn chân (Dorsiflexion) - L4, L5" }
];

const mocaDomains = [
    { id: "mo01", name: "Chức năng điều hành (0-5)", max: 5 },
    { id: "mo02", name: "Định danh động vật (0-3)", max: 3 },
    { id: "mo03", name: "Chú ý và tập trung (0-6)", max: 6 },
    { id: "mo04", name: "Ngôn ngữ cấu trúc (0-3)", max: 3 },
    { id: "mo05", name: "Tư duy trừu tượng hóa (0-2)", max: 2 },
    { id: "mo06", name: "Nhắc lại trì hoãn 5 từ (0-5)", max: 5 },
    { id: "mo07", name: "Định hướng không/thời gian (0-6)", max: 6 }
];

// 2. Khởi tạo giao diện khi load trang web
document.addEventListener("DOMContentLoaded", () => {
    renderCCI();
    renderBarthel();
    renderMRC();
    renderMoCA();
    setupEventListeners();
});

// Hàm ẩn hiện trường linh động
function toggleInput(elem, targetId, triggerValue, isInverse = false) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const isMatch = elem.value === triggerValue;
    const shouldShow = isInverse ? !isMatch : isMatch;
    if (shouldShow) target.classList.remove('hidden');
    else target.classList.add('hidden');
}

function toggleAlcohol(elem) {
    const fields = document.querySelectorAll('.alcohol-fields');
    fields.forEach(f => {
        if (elem.value === "1") f.classList.remove('hidden');
        else f.classList.add('hidden');
    });
}

// 3. Hàm Sinh Giao Diện chi tiết từng Bảng điểm
function renderCCI() {
    const container = document.getElementById("cci_container");
    container.innerHTML = cciDiseases.map(d => `
        <label class="flex items-center gap-2 p-2 bg-gray-50 rounded text-xs cursor-pointer hover:bg-gray-100">
            <input type="checkbox" id="${d.id}" class="cci-cb" value="${d.score}" onchange="calculateCCI()">
            <span><strong>${d.name}</strong> (+${d.score}đ)</span>
        </label>
    `).join('');
}

function renderBarthel() {
    const tbody = document.getElementById("barthel_table_body");
    tbody.innerHTML = barthelItems.map(item => {
        const genOptions = (type) => `
            <select class="form-input text-xs barthel-${type}" data-item="${item.id}" onchange="calculateBarthel()">
                ${item.options.map(o => `<option value="${o.v}">${o.v}đ — ${o.t}</option>`).join('')}
            </select>
        `;
        return `
            <tr>
                <td class="table-td font-semibold text-gray-700">${item.name}</td>
                <td class="table-td">${genOptions('before')}</td>
                <td class="table-td">${genOptions('now')}</td>
            </tr>
        `;
    }).join('');
    calculateBarthel();
}

function renderMRC() {
    const tbody = document.getElementById("mrc_table_body");
    tbody.innerHTML = mrcMuscleGroups.map(m => `
        <tr>
            <td class="table-td text-xs font-semibold">${m.name}</td>
            <td class="table-td text-center">
                <input type="number" min="0" max="5" value="5" class="form-input text-center w-24 mx-auto mrc-r" onchange="calculateMRC()">
            </td>
            <td class="table-td text-center">
                <input type="number" min="0" max="5" value="5" class="form-input text-center w-24 mx-auto mrc-l" onchange="calculateMRC()">
            </td>
        </tr>
    `).join('');
    calculateMRC();
}

function renderMoCA() {
    const container = document.getElementById("moca_fields_container");
    container.innerHTML = mocaDomains.map(d => `
        <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">${d.name}</label>
            <input type="number" min="0" max="${d.max}" value="0" class="form-input moca-score" onchange="calculateMoCA()">
        </div>
    `).join('');
}

// 4. Các hàm Logic tự động Tính điểm
function calculateCCI() {
    let total = 0;
    document.querySelectorAll(".cci-cb:checked").forEach(cb => total += parseInt(cb.value));
    document.getElementById("cci_total").innerText = total;
}

function calculateBarthel() {
    let totalBefore = 0, totalNow = 0;
    document.querySelectorAll(".barthel-before").forEach(s => totalBefore += parseInt(s.value));
    document.querySelectorAll(".barthel-now").forEach(s => totalNow += parseInt(s.value));
    document.getElementById("barthel_before_total").innerText = totalBefore;
    document.getElementById("barthel_now_total").innerText = totalNow;
}

function calculateMRC() {
    let total = 0;
    document.querySelectorAll(".mrc-r, .mrc-l").forEach(input => {
        let val = parseInt(input.value) || 0;
        if (val < 0) val = 0; if (val > 5) val = 5;
        input.value = val;
        total += val;
    });
    document.getElementById("mrc_total").innerText = total;
    const status = document.getElementById("mrc_status");
    if(total < 48) { status.innerText = "ICU-AW (+) Biến chứng yếu cơ"; status.className = "text-red-600 font-bold"; }
    else { status.innerText = "Bình thường"; status.className = "text-green-600 font-bold"; }
}

function calculateMoCA() {
    let total = 0;
    document.querySelectorAll(".moca-score").forEach(input => {
        let val = parseInt(input.value) || 0;
        total += val;
    });
    let addEdu = parseInt(document.getElementById("moca_edu_add").value) || 0;
    let finalMoCA = Math.min(30, total + addEdu);
    document.getElementById("moca_total").innerText = finalMoCA;
}

// Thiết lập lắng nghe sự kiện thay đổi ngày tháng, cân nặng để tự động hóa tính toán phụ trợ
function setupEventListeners() {
    // Tự động tính tuổi khi nhập năm sinh
    document.getElementById("a03_namsinh").addEventListener("input", function() {
        const currentYear = new Date().getFullYear();
        const birthYear = parseInt(this.value);
        if(birthYear > 1900 && birthYear <= currentYear) {
            const age = currentYear - birthYear;
            document.getElementById("a03_tuoi").value = age;
            // Tự động tích điểm tuổi cho NRS-2002 nếu tuổi >= 70
            document.getElementById("n06_tuoi70").checked = (age >= 70);
            calculateNRS();
        }
    });

    // Tự động tính số ngày nằm hồi sức cấp cứu ICU
    const calcIcuDays = () => {
        const d1 = new Date(document.getElementById("b01_nhap").value);
        const d2 = new Date(document.getElementById("b01_xuat").value);
        if(d1 && d2 && d2 >= d1) {
            const timeDiff = d2.getTime() - d1.getTime();
            document.getElementById("b02_ngay_icu").value = Math.ceil(timeDiff / (1000 * 3600 * 24));
        }
    };
    document.getElementById("b01_nhap").addEventListener("change", calcIcuDays);
    document.getElementById("b01_xuat").addEventListener("change", calcIcuDays);

    // Tự động tính số ngày nằm SDU / khoa Nội hậu hồi sức
    const calcSduDays = () => {
        const d1 = new Date(document.getElementById("p01_ngay_vao_sdu").value);
        const d2 = new Date(document.getElementById("p02_ngay_ra_vien").value);
        if(d1 && d2 && d2 >= d1) {
            const timeDiff = d2.getTime() - d1.getTime();
            document.getElementById("p03_time_sdu").value = Math.ceil(timeDiff / (1000 * 3600 * 24));
        }
    };
    document.getElementById("p01_ngay_vao_sdu").addEventListener("change", calcSduDays);
    document.getElementById("p02_ngay_ra_vien").addEventListener("change", calcSduDays);

    // Tính toán chỉ số khối cơ thể BMI tự động
    const calcBmi = () => {
        const w = parseFloat(document.getElementById("nrs_weight").value);
        const h = parseFloat(document.getElementById("nrs_height").value);
        if(w > 0 && h > 0) {
            const bmi = w / (h * h);
            document.getElementById("nrs_bmi").value = bmi.toFixed(1);
            document.getElementById("n01_bmi_low").checked = (bmi < 20.5);
            calculateNRS();
        }
    };
    document.getElementById("nrs_weight").addEventListener("input", calcBmi);
    document.getElementById("nrs_height").addEventListener("input", calcBmi);

    // Lắng nghe thay đổi sảng (CAM)
    document.querySelectorAll(".cam-cb").forEach(cb => cb.addEventListener("change", calculateCAM));
    // Lắng nghe thay đổi NRS-2002
    document.querySelectorAll(".nrs-calc").forEach(cb => cb.addEventListener("change", calculateNRS));
}

function calculateCAM() {
    const ca1 = document.getElementById("ca1").checked;
    const ca2 = document.getElementById("ca2").checked;
    const ca3 = document.getElementById("ca3").checked;
    const ca4 = document.getElementById("ca4").checked;
    const status = document.getElementById("cam_result");
    
    // Tiêu chuẩn CAM chẩn đoán sảng: CA1 + CA2 và có thêm (CA3 hoặc CA4)
    if (ca1 && ca2 && (ca3 || ca4)) {
        status.innerText = "DƯƠNG TÍNH (Bệnh nhân đang có sảng cấp tính)";
        status.className = "text-red-600 font-bold bg-red-50 px-2 py-1 rounded";
    } else {
        status.innerText = "ÂM TÍNH (Không sảng)";
        status.className = "text-green-600 font-bold";
    }
}

function calculateNRS() {
    let score = 0;
    if(document.getElementById("n01_bmi_low").checked) score += 1;
    if(document.getElementById("n02_sutcan").checked) score += 1;
    if(document.getElementById("n03_anit").checked) score += 1;
    if(document.getElementById("n04_benhnang").checked) score += 1;
    if(document.getElementById("n06_tuoi70").checked) score += 1;

    document.getElementById("nrs_total").innerText = score;
    const status = document.getElementById("nrs_status");
    if(score >= 3) {
        status.innerText = "CÓ NGUY CƠ DINH DƯỠNG (Cần can thiệp chế độ đặc biệt)";
        status.className = "text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded";
    } else {
        status.innerText = "Không nguy cơ sơ bộ";
        status.className = "text-green-600 font-bold";
    }
}

// 5. Thu thập toàn bộ form và Xuất file dữ liệu nghiên cứu sạch (JSON)
document.getElementById("gPicsForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Tạo cấu trúc JSON lưu trữ đồng nhất dữ liệu
    const researchData = {
        meta: {
            ma_bn: document.getElementById("ma_bn").value,
            ngay_t0: document.getElementById("ngay_t0").value,
            nguoi_thu_thap: document.getElementById("nguoi_thu_thap").value,
            nguon_icu: document.getElementById("nguon_icu").value,
            phan_nhom: document.getElementById("phan_nhom").value,
            exported_at: new Date().toISOString()
        },
        phan_1_chung: {
            ho_ten: document.getElementById("a01_hoten").value,
            gioi_tinh: document.querySelector('input[name="a02_gioitinh"]:checked')?.value || "N/A",
            nam_sinh: document.getElementById("a03_namsinh").value,
            tuoi: document.getElementById("a03_tuoi").value,
            hoc_van: document.getElementById("a04_hocvan").value,
            nghe_nghiep: document.getElementById("a05_nghenghip").value,
            nghe_nghiep_khac: document.getElementById("a05_khac").value,
            hon_nhan: document.getElementById("a06_honnhan").value,
            song_cung: document.getElementById("a07_songvoi").value,
            khu_vuc: document.getElementById("a08_khuvuc").value,
            kinh_te: document.getElementById("a09_kinhte").value,
            bhyte: document.getElementById("a10_bhyte").value,
            bhyte_loai: document.getElementById("a10_loai").value,
            sdt: document.getElementById("a11_sdt").value,
            thoi_quen: {
                hut_thuoc_hien_tai: document.getElementById("l01_hutthuoc").value,
                hut_thuoc_truoc_day: document.getElementById("l02_truocday").value,
                bao_nam: document.getElementById("l03_baonam").value,
                uong_ruou_bia: document.getElementById("l04_ruoubia").value,
                tan_suat_ruou: document.getElementById("l05_tansuat").value,
                don_vi_ruou: document.getElementById("l06_donvi").value
            }
        },
        phan_2_icu: {
            ngay_nhap: document.getElementById("b01_nhap").value,
            ngay_xuat: document.getElementById("b01_xuat").value,
            ngay_nam_icu: document.getElementById("b02_ngay_icu").value,
            chand_oan_chinh: document.getElementById("b03_chandoan").value,
            ngay_tho_may: document.getElementById("b04_thomay").value,
            apache_ii: document.getElementById("b05_apache").value,
            sofa_max: document.getElementById("b06_sofa").value,
            ngay_sang_icu: document.getElementById("b07_ngaysang").value,
            benzo_midazolam_eq: document.getElementById("b08_benzo").value,
            opioid_morphine_eq: document.getElementById("b09_opioid").value,
            abcdef_score: document.getElementById("b10_abcdef").value,
            nrs_pain: document.getElementById("b11_nrspain").value,
            nuoi_an_icu: document.getElementById("b12_nuoian").value
        },
        phan_3_t0_scores: {
            cci_score: parseInt(document.getElementById("cci_total").innerText),
            cfs_score: parseInt(document.getElementById("cfs_score").value),
            barthel: {
                before: parseInt(document.getElementById("barthel_before_total").innerText),
                now: parseInt(document.getElementById("barthel_now_total").innerText)
            },
            mrc_icu_aw: {
                score: parseInt(document.getElementById("mrc_total").innerText),
                is_icu_aw: parseInt(document.getElementById("mrc_total").innerText) < 48
            },
            handgrip_r: document.getElementById("f01_handgrip_r").value,
            handgrip_l: document.getElementById("f02_handgrip_l").value,
            tug_thuc_hien: document.getElementById("f04_tug_able").value,
            tug_time: document.getElementById("f03_tug_time").value,
            moca_score: parseInt(document.getElementById("moca_total").innerText),
            moca_method: document.getElementById("moca_method").value,
            cam_sdu: document.getElementById("cam_result").innerText.includes("DƯƠNG TÍNH"),
            nrs_2002: {
                score: parseInt(document.getElementById("nrs_total").innerText),
                bmi: document.getElementById("nrs_bmi").value
            }
        },
        phan_6_ket_cuc: {
            ngay_vao_sdu: document.getElementById("p01_ngay_vao_sdu").value,
            ngay_ra_vien: document.getElementById("p02_ngay_ra_vien").value,
            time_sdu: document.getElementById("p03_time_sdu").value,
            time_all_hospital: document.getElementById("p04_time_all").value,
            tinh_trang: document.getElementById("p05_status").value,
            tu_vong_ngay: document.getElementById("p06_date").value,
            tu_vong_nguyen_nhan: document.getElementById("p06_reason").value
        }
    };

    // Tạo blob tải xuống máy tính file dữ liệu sạch dạng văn bản JSON
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(researchData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `GPICS_BN_${researchData.meta.ma_bn || 'X'}_T0.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
});

function resetForm() {
    if(confirm("Anh có chắc chắn muốn xóa toàn bộ dữ liệu đang nhập để làm lại từ đầu?")) {
        document.getElementById("gPicsForm").reset();
        // Reset điểm text
        document.getElementById("cci_total").innerText = "0";
        calculateBarthel();
        calculateMRC();
        calculateMoCA();
        calculateCAM();
        document.getElementById("nrs_total").innerText = "0";
        document.getElementById("nrs_bmi").value = "";
    }
}