import esbuild from "esbuild";
import fs from 'fs';
import { exec } from "child_process";

const AUTO_FOCUS_ENABLED = false;

/**
 * Push build products into production
 */
const push = () => {
    console.log("\n⬆️  Pushing...");

    exec("echo 'y' | npx clasp push", (err, stdout) => {
        if (err) {
            console.log(`\n🚨 Push failed with following error:\n`)
            throw new Error(err)
        }

        console.log(stdout)
        openOrRefresh()
    })
}

let isWatching = false;
/**
 * Start watching for changes
 */
const watch = () => {
    if (!isWatching) {
        if (deploymentId) {
            console.log(`\n🌐 Your app is available at: https://script.google.com/macros/s/${deploymentId}/exec\n`)
            console.log(`Remember to configure the deployment settings at: https://script.google.com/home/projects/${scriptId}/deployments\n`)
        }
        console.log(`🔄 Watching for changes...\n`)
        isWatching = true;

        fs.watch("./src", { recursive: true }, async event => {
            if (event === "change") {
                await buildClient();
                push();
            }
        })
    }
}

let deploymentId = null;
let scriptId = null;

// Get Script ID from .clasp.json
try {
    const claspConfig = JSON.parse(fs.readFileSync('.clasp.json', 'utf8'));
    scriptId = claspConfig.scriptId;
} catch (error) {
    console.log('⚠️  Could not read .clasp.json file');
}

/**
 * Opens or refreshes the deployment
 */
const openOrRefresh = () => {
    if (deploymentId === null) {
        // Get @HEAD deployment ID
        exec("npx clasp deployments | grep '@HEAD' | cut -d ' ' -f2", (err, stdout) => {
            if (err) {
                console.log(`\n🚨 OpenOrRefresh failed with following error:\n`)
                throw new Error(err)
            }
            
            deploymentId = stdout.toString().trim();
            console.log(`\n🌐 Your app is available at: https://script.google.com/macros/s/${deploymentId}/exec`)
            console.log(`\nRemember to configure the deployment settings at: https://script.google.com/home/projects/${scriptId}/deployments\n`)
            watch();
        })
    } else {
        watch();
    }
}

/**
 * Build configuration for Client files
 */
const buildClient = async () => {
    const htmlTemplate = (js, css) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Involvent - Escola de Dança</title>
    <meta name="description" content="A sua melhor chance para aprender a dançar! Forró, hip hop, samba de gafieira, bolero, sertanejo universitário, vanera paulista, zouk e muito mais!">
    <meta name="keywords" content="escola de dança, forró, hip hop, samba de gafieira, bolero, sertanejo, zouk, aula experimental, Involvent">
    <meta property="og:title" content="Involvent - Escola de Dança">
    <meta property="og:description" content="A sua melhor chance para aprender a dançar! Do iniciante ao avançado com profissionais de qualidade.">
    <meta property="og:type" content="website">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>${css}</style>
</head>
<body>
    <div id="root"></div>
    <script>${js}</script>
</body>
</html>`

    // Read CSS file directly
    const processCss = () => {
        return fs.readFileSync('./src/styles.css', 'utf8');
    };

    return esbuild
        .build({
            entryPoints: ["src/index.js"],
            outfile: "dist/bundle.js",
            bundle: true,
            minify: false,
            sourcemap: false,
            format: 'iife',
            target: ['es2015'],
            loader: { 
                '.js': 'jsx',
                '.jsx': 'jsx',
                '.png': 'dataurl',
                '.jpg': 'dataurl',
                '.jpeg': 'dataurl',
                '.gif': 'dataurl',
                '.svg': 'dataurl'
            }
        })
        .then(() => {
            const js = fs.readFileSync("./dist/bundle.js", { encoding: "utf-8" });
            const css = processCss();
            fs.writeFileSync("./dist/index.html", htmlTemplate(js, css));
            
            // Copiar outros arquivos
            fs.copyFileSync("./Code.gs", "./dist/Code.gs");
            fs.copyFileSync("./appsscript.json", "./dist/appsscript.json");
            
            // Copiar pasta assets
            if (fs.existsSync("./assets")) {
                fs.cpSync("./assets", "./dist/assets", { recursive: true });
            }
        })
        .then(() => {
            fs.rmSync("./dist/bundle.js");
        })
        .then(() => {
            console.log("✅ Build complete!")
        })
        .catch((error) => {
            console.log(`❌ Build failed!\n\n${error}`);
            process.exit(1)
        });
}

/**
 * Main build process
 */
const main = async () => {
    try {
        await buildClient();
        push();
    }
    catch (e) {
        process.exit(1);
    }
}

// Check if watch mode is enabled
const watchMode = process.argv.includes('--watch');
if (watchMode) {
    console.log('🔄 Starting in watch mode...');
    watch();
}

main(); 