
        //  Kodingan ini menjalankan fungsi setelah seluruh isi halaman web selesai dimuat. 'DOMContentLoaded' memastikan JavaScript baru dijalankan kalau HTML-nya sudah siap,
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Mengambil elemen dengan id="display" dari HTML dan menyimpannya ke variabel 'display'.
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  menampilkan gambar sesuai yang dipanggil 
            const imgNormal = 'name display.png';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              menentukan gambar di display jika berhasil maka sukses, jika tidak maka error. dan lainnya menampilkan status default
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  akan menampilkan tampilan awal display
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              memanggil function untuk menghapus isi teks
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Fungsinya untuk menghapus 1 karakter terakhir dr teks yang sedang tampil di display.
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Fungsinya untuk menambahkan (menempelkan) nilai baru ke dalam display.
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Fungsinya untuk menghitung hasil dari perhitungan yang ada di display.
             */
            function calculateResult() {
                //  Jika kosong, artinya tidak ada angka atau operator yang bisa dihitung.
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  menunda pergitungan dan dijalankan kembali setelah 1500 milidetik (1,5 detik). lalu kembali keawal
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //   menjalankan kode yg kemungkinan error, jika error maka loncat ke kode berikutnya
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Mengganti semua tanda "%" dengan "/" sesuai dgn jumlah yg dituliskan. misal: "50%" jadi "50/100".
                    ); 
                    
                    //  Mengecek apakah hasil perhitungan adalah angka yang valid
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Jika hasilnya valid, hasilnya akan tampil di layar 'success'
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'ganti coeg';
                    changeImage('error'); //  Menampilkan pesan 'error/ganti coeg'
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  menjalankan setiap tombol yg sudah diberi fungsi sesuai data-value-nya.
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  memilih tindakan berdasarkan tombol yang ditekan. 
                    switch(value) {
                        case 'C':
                            //  jika dipilih 'C' maka akan menghapus seluruh isi layar 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  jika dipilih 'DEL' maka akan menghapus 1 karakter terakhir
                            deleteLastChar();
                            break;
                        case '=':
                            //  jika dipilih '=' maka akan menampilkan hasil perhitungan
                            calculateResult();
                            break;
                        default:
                            //  jika menekan tombal selain yg diatas, maka akan jalan seperti biasa. lalu Mengecek apakah gambar status (statusImage) sedang menunjukkan kondisi sukses atau error.
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Jdi dalam fungsi ini akan dijalankan setiap kali pengguna menekan tombol di keyboard. 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });
        });
