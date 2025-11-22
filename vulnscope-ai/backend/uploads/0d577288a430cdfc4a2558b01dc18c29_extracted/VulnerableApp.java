
public class VulnerableApp {
    public void login(String user, String pass) {
        String query = "SELECT * FROM users WHERE user = '" + user + "' AND pass = '" + pass + "'";
        Statement.execute(query);
    }
    
    public void connect() {
        String password = "superSecretPassword123";
        System.out.println("Connecting...");
    }
}
