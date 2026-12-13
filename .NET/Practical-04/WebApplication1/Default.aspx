<%@ Page Title="Online Event Registration Portal" Language="C#" MasterPageFile="~/Site.Master" AutoEventWireup="true" CodeBehind="Default.aspx.cs" Inherits="WebApplication1._Default" %>

<asp:Content ID="BodyContent" ContentPlaceHolderID="MainContent" runat="server">
    
    <script type="text/javascript">
        function validateTerms(sender, args) {
            var chk = document.getElementById('<%= chkTerms.ClientID %>');
            args.IsValid = chk && chk.checked;
        }
    </script>

    <div class="portal-container">
        
        <!-- Header Section -->
        <div class="portal-header">
            <h1>Online Event Registration Portal</h1>
            <p class="subtitle">Register for your upcoming event</p>
        </div>

        <!-- Registration Success Panel -->
        <asp:Panel ID="pnlResult" runat="server" Visible="false" CssClass="success-card">
            <div class="success-header">
                <asp:Label ID="lblSuccess" runat="server" Text="Registration Successful!" CssClass="success-title"></asp:Label>
            </div>
            <p class="success-sub">Thank you for registering. Below are your submitted registration details:</p>
            
            <div class="result-grid">
                <div class="result-row"><span class="result-label">Full Name:</span> <asp:Label ID="lblResName" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Email Address:</span> <asp:Label ID="lblResEmail" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Mobile Number:</span> <asp:Label ID="lblResMobile" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Date of Birth:</span> <asp:Label ID="lblResDOB" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Gender:</span> <asp:Label ID="lblResGender" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Selected Event:</span> <asp:Label ID="lblResEvent" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Participation Type:</span> <asp:Label ID="lblResParticipation" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Interests / Skills:</span> <asp:Label ID="lblResInterests" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Participants:</span> <asp:Label ID="lblResParticipants" runat="server" CssClass="result-value"></asp:Label></div>
                <div class="result-row"><span class="result-label">Address:</span> <asp:Label ID="lblResAddress" runat="server" CssClass="result-value"></asp:Label></div>
            </div>
        </asp:Panel>

        <!-- Registration Form Panel -->
        <div class="registration-card">
            
            <!-- Validation Summary -->
            <asp:ValidationSummary ID="vSummary" runat="server" 
                HeaderText="Please correct the following errors:" 
                CssClass="validation-summary" 
                DisplayMode="BulletList" 
                ShowSummary="true" />

            <!-- A. Full Name -->
            <div class="form-group">
                <asp:Label ID="lblName" runat="server" Text="Full Name *" AssociatedControlID="txtName" CssClass="form-label"></asp:Label>
                <asp:TextBox ID="txtName" runat="server" CssClass="form-control" placeholder="Enter your full name"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvName" runat="server" ControlToValidate="txtName" ErrorMessage="Please enter your name." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
            </div>

            <!-- B. Email -->
            <div class="form-group">
                <asp:Label ID="lblEmail" runat="server" Text="Email Address *" AssociatedControlID="txtEmail" CssClass="form-label"></asp:Label>
                <asp:TextBox ID="txtEmail" runat="server" CssClass="form-control" placeholder="example@domain.com"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvEmail" runat="server" ControlToValidate="txtEmail" ErrorMessage="Please enter your email address." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
                <asp:RegularExpressionValidator ID="revEmail" runat="server" ControlToValidate="txtEmail" ValidationExpression="^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$" ErrorMessage="Please enter a valid email address." Display="Dynamic" CssClass="error-text"></asp:RegularExpressionValidator>
            </div>

            <!-- C. Mobile Number -->
            <div class="form-group">
                <asp:Label ID="lblMobile" runat="server" Text="Mobile Number *" AssociatedControlID="txtMobile" CssClass="form-label"></asp:Label>
                <asp:TextBox ID="txtMobile" runat="server" CssClass="form-control" placeholder="10-digit mobile number" MaxLength="10"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvMobile" runat="server" ControlToValidate="txtMobile" ErrorMessage="Please enter your mobile number." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
                <asp:RegularExpressionValidator ID="revMobile" runat="server" ControlToValidate="txtMobile" ValidationExpression="^[0-9]{10}$" ErrorMessage="Please enter a valid 10-digit mobile number." Display="Dynamic" CssClass="error-text"></asp:RegularExpressionValidator>
            </div>

            <!-- D. Date of Birth -->
            <div class="form-group">
                <asp:Label ID="lblDOB" runat="server" Text="Date of Birth *" AssociatedControlID="txtDOB" CssClass="form-label"></asp:Label>
                <asp:TextBox ID="txtDOB" runat="server" TextMode="Date" CssClass="form-control"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvDOB" runat="server" ControlToValidate="txtDOB" ErrorMessage="Please enter your date of birth." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
                <asp:CompareValidator ID="cvDOB" runat="server" ControlToValidate="txtDOB" Operator="DataTypeCheck" Type="Date" ErrorMessage="Please enter a valid date." Display="Dynamic" CssClass="error-text"></asp:CompareValidator>
            </div>

            <!-- E. Gender -->
            <div class="form-group">
                <asp:Label ID="lblGender" runat="server" Text="Gender *" CssClass="form-label"></asp:Label>
                <asp:RadioButtonList ID="rblGender" runat="server" RepeatDirection="Horizontal" CssClass="radio-list">
                    <asp:ListItem Text="Male" Value="Male"></asp:ListItem>
                    <asp:ListItem Text="Female" Value="Female"></asp:ListItem>
                    <asp:ListItem Text="Other" Value="Other"></asp:ListItem>
                </asp:RadioButtonList>
                <asp:RequiredFieldValidator ID="rfvGender" runat="server" ControlToValidate="rblGender" ErrorMessage="Please select your gender." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
            </div>

            <!-- F. Event Selection -->
            <div class="form-group">
                <asp:Label ID="lblEvent" runat="server" Text="Event Selection *" AssociatedControlID="ddlEvent" CssClass="form-label"></asp:Label>
                <asp:DropDownList ID="ddlEvent" runat="server" CssClass="form-control">
                    <asp:ListItem Text="Select Event" Value="0"></asp:ListItem>
                    <asp:ListItem Text="Technical Workshop" Value="Technical Workshop"></asp:ListItem>
                    <asp:ListItem Text="Web Development Seminar" Value="Web Development Seminar"></asp:ListItem>
                    <asp:ListItem Text="AI &amp; Machine Learning Workshop" Value="AI &amp; Machine Learning Workshop"></asp:ListItem>
                    <asp:ListItem Text="Cloud Computing Workshop" Value="Cloud Computing Workshop"></asp:ListItem>
                    <asp:ListItem Text="Cyber Security Seminar" Value="Cyber Security Seminar"></asp:ListItem>
                </asp:DropDownList>
                <asp:RequiredFieldValidator ID="rfvEvent" runat="server" ControlToValidate="ddlEvent" InitialValue="0" ErrorMessage="Please select an event." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
            </div>

            <!-- G. Participation Type -->
            <div class="form-group">
                <asp:Label ID="lblParticipation" runat="server" Text="Participation Type *" CssClass="form-label"></asp:Label>
                <asp:RadioButtonList ID="rblParticipation" runat="server" RepeatDirection="Horizontal" CssClass="radio-list">
                    <asp:ListItem Text="Online" Value="Online"></asp:ListItem>
                    <asp:ListItem Text="Offline" Value="Offline"></asp:ListItem>
                </asp:RadioButtonList>
                <asp:RequiredFieldValidator ID="rfvParticipation" runat="server" ControlToValidate="rblParticipation" ErrorMessage="Please select participation type." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
            </div>

            <!-- H. Skills / Interests -->
            <div class="form-group">
                <asp:Label ID="lblInterests" runat="server" Text="Skills / Interests" CssClass="form-label"></asp:Label>
                <asp:CheckBoxList ID="cblInterests" runat="server" RepeatDirection="Horizontal" CssClass="checkbox-list">
                    <asp:ListItem Text="Web Development" Value="Web Development"></asp:ListItem>
                    <asp:ListItem Text="Cloud Computing" Value="Cloud Computing"></asp:ListItem>
                    <asp:ListItem Text="AI/ML" Value="AI/ML"></asp:ListItem>
                    <asp:ListItem Text="Cyber Security" Value="Cyber Security"></asp:ListItem>
                </asp:CheckBoxList>
            </div>

            <!-- I. Number of Participants -->
            <div class="form-group">
                <asp:Label ID="lblParticipants" runat="server" Text="Number of Participants *" AssociatedControlID="ddlParticipants" CssClass="form-label"></asp:Label>
                <asp:DropDownList ID="ddlParticipants" runat="server" CssClass="form-control">
                    <asp:ListItem Text="1" Value="1"></asp:ListItem>
                    <asp:ListItem Text="2" Value="2"></asp:ListItem>
                    <asp:ListItem Text="3" Value="3"></asp:ListItem>
                    <asp:ListItem Text="4" Value="4"></asp:ListItem>
                    <asp:ListItem Text="5" Value="5"></asp:ListItem>
                </asp:DropDownList>
                <asp:RangeValidator ID="rvParticipants" runat="server" ControlToValidate="ddlParticipants" MinimumValue="1" MaximumValue="5" Type="Integer" ErrorMessage="Number of participants must be between 1 and 5." Display="Dynamic" CssClass="error-text"></asp:RangeValidator>
            </div>

            <!-- J. Address -->
            <div class="form-group">
                <asp:Label ID="lblAddress" runat="server" Text="Address *" AssociatedControlID="txtAddress" CssClass="form-label"></asp:Label>
                <asp:TextBox ID="txtAddress" runat="server" TextMode="MultiLine" Rows="3" CssClass="form-control" placeholder="Enter your full address"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvAddress" runat="server" ControlToValidate="txtAddress" ErrorMessage="Please enter your address." Display="Dynamic" CssClass="error-text"></asp:RequiredFieldValidator>
            </div>

            <!-- K. Terms and Conditions -->
            <div class="form-group checkbox-single">
                <asp:CheckBox ID="chkTerms" runat="server" Text="I agree to the terms and conditions." />
                <br />
                <asp:CustomValidator ID="cvTerms" runat="server" OnServerValidate="cvTerms_ServerValidate" ClientValidationFunction="validateTerms" ErrorMessage="You must agree to the terms and conditions." Display="Dynamic" CssClass="error-text"></asp:CustomValidator>
            </div>

            <!-- Action Buttons -->
            <div class="form-actions">
                <asp:Button ID="btnRegister" runat="server" Text="Register" OnClick="btnRegister_Click" CssClass="btn btn-portal-primary" CausesValidation="true" />
                <asp:Button ID="btnReset" runat="server" Text="Reset / Clear" OnClick="btnReset_Click" CssClass="btn btn-portal-secondary" CausesValidation="false" />
            </div>

        </div>
    </div>

</asp:Content>
