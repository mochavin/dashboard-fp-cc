import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import { Head, Link } from '@inertiajs/react';

export default function PrivacyPolicy() {
    return (
        <div className="flex min-h-svh flex-col items-center bg-background p-6 md:p-10">
            <Head title="Privacy Policy" />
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
                        <h1 className="text-2xl font-bold mb-4">Privacy Policy</h1>
                        <p className="text-muted-foreground mb-6">C∞nan – n8n Manager Service</p>
                        <p className="text-sm mb-6">Terakhir diperbarui: 21 Desember 2025</p>
                        
                        <p className="mb-6">
                            Privasi pengguna merupakan prioritas C∞nan. Dokumen Privacy Policy ini menjelaskan bagaimana C∞nan mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi pengguna dalam penggunaan layanan C∞nan.
                        </p>
                        <p className="mb-6">
                            Dengan menggunakan layanan C∞nan, pengguna menyetujui praktik pengelolaan data sebagaimana dijelaskan dalam dokumen ini.
                        </p>

                        <hr className="my-6" />

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">1. Informasi yang Dikumpulkan</h2>
                            <p className="mb-3">C∞nan dapat mengumpulkan informasi berikut:</p>
                            <h3 className="font-medium mb-2">1.1 Informasi Pribadi</h3>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Nama</li>
                                <li>Alamat email</li>
                                <li>Informasi akun pengguna</li>
                                <li>Informasi komunikasi dengan Customer Service (misalnya melalui WhatsApp)</li>
                            </ul>
                            <h3 className="font-medium mb-2">1.2 Informasi Teknis</h3>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Informasi instance n8n (status, waktu pembuatan, penggunaan resource)</li>
                                <li>Log sistem yang berkaitan dengan operasional layanan</li>
                                <li>Informasi waktu akses dan aktivitas sistem</li>
                            </ul>
                            <p className="mt-3">C∞nan tidak mengakses atau memantau isi workflow n8n pengguna, kecuali diperlukan untuk keperluan teknis atau dukungan.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">2. Penggunaan Informasi</h2>
                            <p className="mb-3">Informasi yang dikumpulkan digunakan untuk:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Penyediaan dan pengelolaan layanan C∞nan</li>
                                <li>Manajemen akun pengguna dan saldo credits</li>
                                <li>Proses pembayaran dan top up credits</li>
                                <li>Dukungan teknis dan layanan pelanggan</li>
                                <li>Pemeliharaan, pengembangan, dan peningkatan kualitas layanan</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">3. Sistem Credits dan Pembayaran</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>C∞nan menggunakan sistem credits internal dengan nilai 1 Credit = 1 Rupiah (Rp).</li>
                                <li>Informasi terkait top up credits dicatat untuk keperluan administrasi dan audit internal.</li>
                                <li>Proses top up dilakukan melalui komunikasi dengan Customer Service dan tidak menggunakan payment gateway otomatis.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">4. Penyimpanan dan Keamanan Data</h2>
                            <ol className="list-decimal pl-5 space-y-2">
                                <li>Data pengguna disimpan pada sistem yang dilindungi dengan mekanisme keamanan yang wajar dan sesuai praktik terbaik.</li>
                                <li>Setiap instance n8n dijalankan secara terisolasi, sehingga data antar pengguna tidak saling bercampur.</li>
                                <li>C∞nan berupaya mencegah akses tidak sah, kehilangan, atau kebocoran data.</li>
                            </ol>
                            <p className="mt-3 italic">Namun, C∞nan tidak dapat menjamin keamanan absolut terhadap seluruh risiko teknis.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">5. Pembagian Informasi kepada Pihak Ketiga</h2>
                            <p className="mb-3">C∞nan tidak menjual, menyewakan, atau memperdagangkan data pribadi pengguna kepada pihak ketiga.</p>
                            <p className="mb-3">Informasi pengguna hanya dapat dibagikan jika:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Diperlukan untuk pemenuhan kewajiban hukum</li>
                                <li>Diminta oleh otoritas yang berwenang</li>
                                <li>Diperlukan untuk menjaga keamanan dan integritas sistem</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">6. Hak Pengguna</h2>
                            <p className="mb-3">Pengguna memiliki hak untuk:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Mengakses data pribadi miliknya</li>
                                <li>Memperbarui atau memperbaiki data akun</li>
                                <li>Mengajukan penghapusan akun dan data terkait, sesuai dengan ketentuan sistem</li>
                            </ul>
                            <p className="mt-3">Permintaan terkait data dapat diajukan melalui Customer Service C∞nan.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">7. Retensi Data</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Data pengguna disimpan selama akun masih aktif.</li>
                                <li>Setelah akun dihentikan, data dapat dihapus secara permanen sesuai kebijakan internal C∞nan.</li>
                                <li>Sisa credits yang tidak digunakan tidak dapat dikembalikan.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">8. Cookie dan Teknologi Pelacakan</h2>
                            <p className="mb-3">C∞nan dapat menggunakan cookie atau teknologi serupa untuk:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Menjaga sesi login</li>
                                <li>Meningkatkan pengalaman pengguna</li>
                            </ul>
                            <p className="mt-3">Cookie tidak digunakan untuk pelacakan pihak ketiga atau periklanan.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">9. Perubahan Privacy Policy</h2>
                            <p>C∞nan berhak memperbarui Privacy Policy ini sewaktu-waktu. Perubahan akan diinformasikan melalui platform C∞nan.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-semibold mb-3">10. Kontak</h2>
                            <p>Untuk pertanyaan terkait privasi, data pengguna, atau layanan, silakan hubungi:</p>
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
