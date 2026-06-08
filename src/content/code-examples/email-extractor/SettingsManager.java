import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Properties;

public class SettingsManager {
    private static final String APP_DIR_NAME = ".emailextractor";
    private static final String FILE_NAME = "config.properties";
    private static final String KEY_BASEDIR = "baseDir";

    private final Path configDir;
    private final Path configFile;
    private final Properties props = new Properties();

    public SettingsManager() {
        Path home = Path.of(System.getProperty("user.home"));
        this.configDir = home.resolve(APP_DIR_NAME);
        this.configFile = configDir.resolve(FILE_NAME);
        load();
    }

    private void load() {
        if (!Files.exists(configFile)) {
            return;
        }

        try (InputStream in = Files.newInputStream(configFile)) {
            props.load(in);
        } catch (IOException ignored) {
            // Invalid or unreadable settings should not prevent the app from starting.
        }
    }

    public void save() {
        try {
            Files.createDirectories(configDir);

            try (OutputStream out = Files.newOutputStream(configFile)) {
                props.store(out, "Email Extractor settings");
            }
        } catch (IOException ignored) {
            // Settings persistence is non-critical for extraction.
        }
    }

    public Path getBaseDir() {
        String value = props.getProperty(KEY_BASEDIR);

        if (value == null || value.isBlank()) {
            return null;
        }

        return Path.of(value);
    }

    public void setBaseDir(Path dir) {
        if (dir != null) {
            props.setProperty(KEY_BASEDIR, dir.toString());
        }
    }

    public boolean hasValidBaseDir() {
        Path baseDir = getBaseDir();
        return baseDir != null && Files.isDirectory(baseDir);
    }
}