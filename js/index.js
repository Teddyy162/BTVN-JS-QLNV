
function NhanVien(_tk, _ten, _email, _mk, _ngay, _luong, _cv, _gio) {
    this.taiKhoan = _tk;
    this.hoTen = _ten;
    this.email = _email;
    this.matKhau = _mk;
    this.ngayLam = _ngay;
    this.luongCB = _luong;
    this.chucVu = _cv;
    this.gioLam = _gio;
    this.tongLuong = 0;
    this.loaiNV = "";

    this.tinhTongLuong = function () {
        if (this.chucVu === "Sếp") this.tongLuong = this.luongCB * 3;
        else if (this.chucVu === "Trưởng phòng") this.tongLuong = this.luongCB * 2;
        else this.tongLuong = this.luongCB;
    };

    this.xepLoai = function () {
        if (this.gioLam >= 192) this.loaiNV = "Xuất sắc";
        else if (this.gioLam >= 176) this.loaiNV = "Giỏi";
        else if (this.gioLam >= 160) this.loaiNV = "Khá";
        else this.loaiNV = "Trung bình";
    };
}

let dsnv = [];
const validation = new Validation();

getLocalStorage();

function setLocalStorage() {
    localStorage.setItem("DSNV", JSON.stringify(dsnv));
}

function getLocalStorage() {
    if (localStorage.getItem("DSNV")) {
        const data = JSON.parse(localStorage.getItem("DSNV"));
        dsnv = data.map(function (item) {
            const nv = new NhanVien(item.taiKhoan, item.hoTen, item.email, item.matKhau, item.ngayLam, item.luongCB, item.chucVu, item.gioLam);
            nv.tinhTongLuong();
            nv.xepLoai();
            return nv;
        });
        renderTable(dsnv);
    }
}

function renderTable(array) {
    let content = "";
    array.forEach(function (nv) {
        content += `
            <tr>
                <td>${nv.taiKhoan}</td>
                <td>${nv.hoTen}</td>
                <td>${nv.email}</td>
                <td>${nv.ngayLam}</td>
                <td>${nv.chucVu}</td>
                <td>${nv.tongLuong.toLocaleString()}</td>
                <td>${nv.loaiNV}</td>
                <td>
                    <button class="btn btn-danger" onclick="xoaNV('${nv.taiKhoan}')">Xóa</button>
                    <button class="btn btn-info" data-toggle="modal" data-target="#myModal" onclick="suaNV('${nv.taiKhoan}')">Sửa</button>
                </td>
            </tr>`;
    });
    document.getElementById("tableDanhSach").innerHTML = content;
}

function layThongTinTuForm() {
    const tk = document.getElementById("tknv").value;
    const ten = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const mk = document.getElementById("password").value;
    const ngay = document.getElementById("datepicker").value;
    const luong = document.getElementById("luongCB").value;
    const cv = document.getElementById("chucvu").value;
    const gio = document.getElementById("gioLam").value;

    let isValid = true;

    if (!document.getElementById("tknv").disabled) {
        isValid &= validation.kiemTraRong(tk, "tbTKNV", "Tài khoản không được rỗng") &&
            validation.kiemTraDoDai(tk, "tbTKNV", "Từ 1-6 ký số", 1, 6);

        const checkTrung = dsnv.some(function (nv) { return nv.taiKhoan === tk });
        if (checkTrung) {
            isValid = false;
            document.getElementById("tbTKNV").innerHTML = "Tài khoản đã tồn tại";
            document.getElementById("tbTKNV").style.display = "block";
        }
    }

    isValid &= validation.kiemTraRong(ten, "tbTen", "Tên không được rỗng") && validation.kiemTraChuoi(ten, "tbTen", "Tên phải là chữ");
    isValid &= validation.kiemTraEmail(email, "tbEmail", "Email sai định dạng");
    isValid &= validation.kiemTraMatKhau(mk, "tbMatKhau", "Ít nhất 8 ký tự, Có ít nhất 1 chữ thường, Có ít nhất 1 chữ hoa, Có ít nhất 1 chữ số, Không có khoảng trắng");
    isValid &= validation.kiemTraRong(ngay, "tbNgay", "Ngày không được rỗng");
    isValid &= validation.kiemTraKhoanGiaTri(luong, "tbLuongCB", "Lương 1tr - 20tr, nhập luôn số ra nhé, Ví dụ 1tr: 1000000", 1000000, 20000000);
    isValid &= validation.kiemTraChucVu("chucvu", "tbChucVu", "Chọn chức vụ hợp lệ");
    isValid &= validation.kiemTraKhoanGiaTri(gio, "tbGiolam", "Giờ làm 80-200", 80, 200);

    if (isValid) {
        const nv = new NhanVien(tk, ten, email, mk, ngay, Number(luong), cv, Number(gio));
        nv.tinhTongLuong();
        nv.xepLoai();
        return nv;
    }
    return null;
}

document.getElementById("btnThemNV").onclick = function () {
    const nv = layThongTinTuForm();
    if (nv) {
        dsnv.push(nv);
        renderTable(dsnv);
        setLocalStorage();
        $("#myModal").modal("hide");
        resetForm();
    }
};

function xoaNV(taiKhoan) {
    dsnv = dsnv.filter(item => item.taiKhoan !== taiKhoan);
    setLocalStorage();
    renderTable(dsnv);
}

function suaNV(taiKhoan) {
    const index = dsnv.findIndex(item => item.taiKhoan === taiKhoan);
    if (index !== -1) {
        const nv = dsnv[index];
        document.getElementById("tknv").value = nv.taiKhoan;
        document.getElementById("tknv").disabled = true;
        document.getElementById("name").value = nv.hoTen;
        document.getElementById("email").value = nv.email;
        document.getElementById("password").value = nv.matKhau;
        document.getElementById("datepicker").value = nv.ngayLam;
        document.getElementById("luongCB").value = nv.luongCB;
        document.getElementById("chucvu").value = nv.chucVu;
        document.getElementById("gioLam").value = nv.gioLam;

        document.getElementById("btnThemNV").style.display = "none";
        document.getElementById("btnCapNhat").style.display = "inline-block";
    }
}

document.getElementById("btnCapNhat").onclick = function () {
    const nvMoi = layThongTinTuForm();
    if (nvMoi) {
        const index = dsnv.findIndex(item => item.taiKhoan === nvMoi.taiKhoan);
        if (index !== -1) {
            dsnv[index] = nvMoi;
            renderTable(dsnv);
            setLocalStorage();
            $("#myModal").modal("hide");
            resetForm();
        }
    }
};

// Reset Form
function resetForm() {
    document.getElementById("tknv").disabled = false;
    document.getElementById("tknv").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("datepicker").value = "";
    document.getElementById("luongCB").value = "";
    document.getElementById("chucvu").selectedIndex = 0;
    document.getElementById("gioLam").value = "";

    document.getElementById("btnThemNV").style.display = "inline-block";
    document.getElementById("btnCapNhat").style.display = "none";

    const spans = document.querySelectorAll(".sp-thongbao");
    spans.forEach(span => {
        span.innerHTML = "";
        span.style.display = "none";
    });
}

const btnThemMain = document.getElementById("btnThem");
if (btnThemMain) {
    btnThemMain.onclick = function () {
        resetForm();
    }
}

document.getElementById("searchName").oninput = function () {
    const tuKhoa = document.getElementById("searchName").value.trim().toLowerCase();
    const danhSachLoc = dsnv.filter(function (nv) {
        const noiDungTimKiem = `
            ${nv.taiKhoan} 
            ${nv.hoTen} 
            ${nv.email} 
            ${nv.chucVu} 
            ${nv.loaiNV}
        `.toLowerCase();
        return noiDungTimKiem.indexOf(tuKhoa) !== -1;
    });
    renderTable(danhSachLoc);
};