function Validation() {
    this.kiemTraRong = function (value, spanId, mess) {
        if (value.trim() === "") {
            document.getElementById(spanId).style.display = "block";
            document.getElementById(spanId).innerHTML = mess;
            return false;
        }
        document.getElementById(spanId).style.display = "none";
        return true;
    };

    this.kiemTraDoDai = function (value, spanId, mess, min, max) {
        if (value.length >= min && value.length <= max) {
            // Nếu độ dài nằm trong khoảng hợp lệ
            document.getElementById(spanId).innerHTML = "";
            document.getElementById(spanId).style.display = "none";
            return true;
        }
        // Nếu sai độ dài, hiển thị thông báo lỗi
        document.getElementById(spanId).innerHTML = mess;
        document.getElementById(spanId).style.display = "block";
        return false;
    };

    this.kiemTraChuoi = function (value, spanId, mess) {
        var letter = "^[a-zA-Z_ÀÁÂÃÈÉÊẾÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶ" +
            "ẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểếìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶ" +
            "ẸẺẼỀỀỂ毂恢嵇绘晖诲徽诙卉汇会讳绘诲徽诙卉汇会讳 ]+$";
        if (value.match(letter)) {
            document.getElementById(spanId).style.display = "none";
            return true;
        }
        document.getElementById(spanId).style.display = "block";
        document.getElementById(spanId).innerHTML = mess;
        return false;
    };

    this.kiemTraEmail = function (value, spanId, mess) {
        var letter = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (value.match(letter)) {
            document.getElementById(spanId).style.display = "none";
            return true;
        }
        document.getElementById(spanId).style.display = "block";
        document.getElementById(spanId).innerHTML = mess;
        return false;
    };

    this.kiemTraMatKhau = function (value, spanId, mess) {
        var letter = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S{8,}$/; // hoặc dùng bản chỉ chữ+số
        if (value.match(letter)) {
            document.getElementById(spanId).style.display = "none";
            return true;
        }
        document.getElementById(spanId).style.display = "block";
        document.getElementById(spanId).innerHTML = mess;
        return false;
    };

    this.kiemTraChucVu = function (idSelect, spanId, mess) {
        if (document.getElementById(idSelect).selectedIndex !== 0) {
            document.getElementById(spanId).style.display = "none";
            return true;
        }
        document.getElementById(spanId).style.display = "block";
        document.getElementById(spanId).innerHTML = mess;
        return false;
    };

    this.kiemTraKhoanGiaTri = function (value, spanId, mess, min, max) {
        if (value >= min && value <= max) {
            document.getElementById(spanId).style.display = "none";
            return true;
        }
        document.getElementById(spanId).style.display = "block";
        document.getElementById(spanId).innerHTML = mess;
        return false;
    };
}