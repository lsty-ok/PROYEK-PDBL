const { execSync } = require('child_process');

describe('Monkey Test', () => {
    it('seharusnya menjalankan monkey test (random events) tanpa crash', async () => {
        // Appium akan membuka aplikasi (com.example.flutter_application_1) saat test dimulai
        
        const packageName = 'com.example.flutter_application_1';
        const numberOfEvents = 500; // Jumlah aksi acak yang akan dilakukan
        
        console.log(`\nMemulai Monkey Test dengan ${numberOfEvents} events...`);
        
        try {
            // Kita memanfaatkan adb bawaan Android untuk stress test sesungguhnya
            const output = execSync(`adb shell monkey -p ${packageName} -v ${numberOfEvents}`);
            
            console.log('--- Output Monkey Test ---');
            console.log(output.toString());
            console.log('--------------------------');
            
            // Jika tidak ada error yang dilempar oleh execSync, berarti tidak ada crash fatal (System UI ANR/Crash)
        } catch (error) {
            console.error('Monkey test mendeteksi Crash atau error:', error.message);
            if (error.stdout) console.log(error.stdout.toString());
            if (error.stderr) console.error(error.stderr.toString());
            throw new Error('Monkey Test gagal karena aplikasi mengalami crash/error.');
        }
    });
});
