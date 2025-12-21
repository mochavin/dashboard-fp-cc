import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import { Head, Link } from '@inertiajs/react';

export default function TermsOfService() {
    return (
        <div className="flex min-h-svh flex-col items-center bg-background p-6 md:p-10">
            <Head title="Terms of Service" />
            <div className="w-full max-w-3xl">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={home().url}
                            className="flex flex-col items-center gap-2 font-medium"
                        >
                            <AppLogoIcon className="h-9 w-9" />
                            <span className="text-xl font-bold">C∞nan</span>
                        </Link>
                    </div>

                    <div className="prose prose-sm dark:prose-invert max-w-none rounded-lg border bg-card p-8 shadow-sm">
                        <h1 className="text-2xl font-bold mb-4">Terms of Service (ToS)</h1>
                        <p className="text-muted-foreground mb-6">C∞nan – n8n Manager Service</p>
                        <p className="text-sm mb-6">Terakhir diperbarui: 21 Desember 2025</p>
                        
                        <p className="mb-6">
                            Dengan menggunakan layanan C∞nan, pengguna dianggap telah membaca, memahami, dan menyetujui seluruh ketentuan yang tercantum dalam Terms of Service (ToS) ini.
                        </p>

                        <hr className="my-6" />

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">1. Definisi</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li><strong>C∞nan</strong> adalah layanan berbasis Platform as a Service (PaaS) yang menyediakan manajemen instance n8n secara terisolasi berbasis container.</li>
                                <li><strong>Pengguna</strong> adalah individu atau pihak yang terdaftar dan menggunakan layanan C∞nan.</li>
                                <li><strong>Instance n8n</strong> adalah satu lingkungan n8n yang berjalan secara terisolasi dan dialokasikan khusus untuk satu pengguna.</li>
                                <li><strong>Credits</strong> adalah satuan nilai pembayaran internal dalam sistem C∞nan, dengan konversi 1 Credit = 1 Rupiah (Rp).</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">2. Ruang Lingkup Layanan</h2>
                            <p className="mb-3">C∞nan menyediakan layanan berupa:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Pembuatan dan pengelolaan instance n8n</li>
                                <li>Isolasi data dan resource antar pengguna</li>
                                <li>Monitoring status instance</li>
                                <li>Pengelolaan akun pengguna dan credits</li>
                            </ul>
                            <p className="mt-3">C∞nan tidak bertanggung jawab atas isi workflow, integrasi eksternal, maupun data yang diproses oleh instance n8n pengguna.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">3. Model Pembayaran dan Credits</h2>
                            <ol className="list-decimal pl-5 space-y-2">
                                <li>Seluruh transaksi dalam C∞nan menggunakan Credits.</li>
                                <li>Nilai konversi credits ditetapkan sebagai berikut:
                                    <ul className="list-disc pl-5 mt-1">
                                        <li>1 Rupiah (Rp) = 1 Credit</li>
                                    </ul>
                                </li>
                                <li>Credits digunakan untuk:
                                    <ul className="list-disc pl-5 mt-1">
                                        <li>Pembayaran langganan instance n8n</li>
                                        <li>Layanan tambahan yang disediakan C∞nan di masa mendatang</li>
                                    </ul>
                                </li>
                            </ol>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">4. Harga dan Langganan Instance n8n</h2>
                            <ol className="list-decimal pl-5 space-y-2">
                                <li>Setiap pengguna dapat membuat 1 instance n8n dengan biaya:
                                    <ul className="list-disc pl-5 mt-1">
                                        <li>Rp50.000 / bulan (50.000 credits per bulan)</li>
                                    </ul>
                                </li>
                                <li>Biaya langganan akan dipotong secara bulanan dari saldo credits pengguna.</li>
                                <li>Apabila saldo credits tidak mencukupi, instance n8n dapat:
                                    <ul className="list-disc pl-5 mt-1">
                                        <li>Dinonaktifkan sementara, atau</li>
                                        <li>Dihentikan sesuai kebijakan C∞nan.</li>
                                    </ul>
                                </li>
                                <li>Harga dapat berubah sewaktu-waktu dengan pemberitahuan terlebih dahulu kepada pengguna.</li>
                            </ol>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">5. Top Up Credits</h2>
                            <ol className="list-decimal pl-5 space-y-2">
                                <li>Proses top up credits tidak dilakukan secara otomatis melalui sistem.</li>
                                <li>Untuk melakukan top up credits, pengguna wajib menghubungi Customer Service C∞nan melalui:
                                    <ul className="list-disc pl-5 mt-1">
                                        <li>WhatsApp / Telepon: 0812-3456-7890</li>
                                    </ul>
                                </li>
                                <li>Setelah pembayaran dikonfirmasi oleh Customer Service, credits akan ditambahkan ke akun pengguna.</li>
                                <li>Credits yang telah dibeli tidak dapat diuangkan kembali (non-refundable).</li>
                            </ol>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">6. Kewajiban dan Tanggung Jawab Pengguna</h2>
                            <p className="mb-3">Pengguna bertanggung jawab untuk:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Menjaga kerahasiaan akun dan kredensial</li>
                                <li>Menggunakan layanan sesuai hukum yang berlaku</li>
                                <li>Tidak menyalahgunakan resource untuk aktivitas ilegal, spam, atau merugikan pihak lain</li>
                            </ul>
                            <p className="mt-3">C∞nan berhak menangguhkan atau menghentikan layanan jika ditemukan pelanggaran.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">7. Ketersediaan Layanan</h2>
                            <p>C∞nan berupaya menyediakan layanan secara optimal, namun tidak menjamin layanan bebas dari gangguan, pemeliharaan, atau kegagalan sistem.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">8. Penghentian Layanan</h2>
                            <ol className="list-decimal pl-5 space-y-2">
                                <li>Pengguna dapat menghentikan penggunaan layanan kapan saja.</li>
                                <li>C∞nan berhak menghentikan layanan apabila:
                                    <ul className="list-disc pl-5 mt-1">
                                        <li>Pengguna melanggar ToS</li>
                                        <li>Credits tidak mencukupi untuk perpanjangan layanan</li>
                                    </ul>
                                </li>
                                <li>Sisa credits yang tidak digunakan tidak dikembalikan.</li>
                            </ol>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">9. Perubahan Ketentuan</h2>
                            <p>C∞nan berhak mengubah Terms of Service ini sewaktu-waktu. Perubahan akan diinformasikan melalui platform C∞nan.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">10. Kontak</h2>
                            <p>Untuk pertanyaan, bantuan, atau top up credits, pengguna dapat menghubungi:</p>
                            <p className="mt-2 font-medium">Customer Service C∞nan</p>
                            <p>📞 0812-3456-7890</p>
                        </section>
                    </div>
                    
                    <div className="flex justify-center">
                        <Link href={home().url} className="text-sm text-muted-foreground hover:text-primary underline underline-offset-4">
                            Kembali ke Beranda
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
