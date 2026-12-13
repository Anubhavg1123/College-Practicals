<%@ Page Language="C#" AutoEventWireup="true" CodeFile="Login.aspx.cs" Inherits="Login" %>

<!DOCTYPE html>
<html>
<head runat="server">
    <title>Academic System - Login</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 40px; }
        .login-box { width: 350px; margin: 0 auto; background: #ffffff; padding: 25px; border: 1px solid #cccccc; border-radius: 5px; }
        h2 { text-align: center; color: #333333; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input[type="text"], input[type="password"] { width: 93%; padding: 8px; border: 1px solid #ccc; }
        .btn { background-color: #0066cc; color: white; padding: 8px 15px; border: none; cursor: pointer; width: 100%; font-size: 14px; }
        .btn:hover { background-color: #004c99; }
        .error { color: red; font-size: 13px; }
    </style>
</head>
<body>
    <form id="form1" runat="server">
        <div class="login-box">
            <h2>Student / Staff Login</h2>
            
            <div class="form-group">
                <label>Username:</label>
                <asp:TextBox ID="txtUsername" runat="server"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvUser" runat="server" ControlToValidate="txtUsername" 
                    ErrorMessage="Username is required" ForeColor="Red" Display="Dynamic"></asp:RequiredFieldValidator>
            </div>

            <div class="form-group">
                <label>Password:</label>
                <asp:TextBox ID="txtPassword" runat="server" TextMode="Password"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvPass" runat="server" ControlToValidate="txtPassword" 
                    ErrorMessage="Password is required" ForeColor="Red" Display="Dynamic"></asp:RequiredFieldValidator>
            </div>

            <div class="form-group">
                <asp:CheckBox ID="chkRemember" runat="server" Text=" Remember Me (Uses Cookie)" />
            </div>

            <div class="form-group">
                <asp:Button ID="btnLogin" runat="server" Text="Login" CssClass="btn" OnClick="btnLogin_Click" />
            </div>

            <asp:Label ID="lblMessage" runat="server" CssClass="error"></asp:Label>
            <br /><br />
            <small style="color: #666;">(Demo Credentials: <b>admin</b> / <b>1234</b>)</small>
        </div>
    </form>
</body>
</html>
