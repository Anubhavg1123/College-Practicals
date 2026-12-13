using System;

public partial class Leave : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        // 1. SESSION CHECK: Validate user authentication
        if (Session["username"] == null)
        {
            Response.Redirect("Login.aspx");
            return;
        }

        lblUser.Text = Session["username"].ToString();
    }

    // 2. RICH CONTROL EVENT: Date selection for From Date
    protected void calFrom_SelectionChanged(object sender, EventArgs e)
    {
        lblFromDate.Text = calFrom.SelectedDate.ToShortDateString();
        lblMessage.Text = "";
    }

    // 3. RICH CONTROL EVENT: Date selection for To Date
    protected void calTo_SelectionChanged(object sender, EventArgs e)
    {
        lblToDate.Text = calTo.SelectedDate.ToShortDateString();
        lblMessage.Text = "";
    }

    protected void btnApply_Click(object sender, EventArgs e)
    {
        // Validate calendar date selections
        if (calFrom.SelectedDate == DateTime.MinValue || calTo.SelectedDate == DateTime.MinValue)
        {
            lblMessage.Text = "Please select both From Date and To Date using the calendars.";
            lblMessage.ForeColor = System.Drawing.Color.Red;
            pnlResult.Visible = false;
            return;
        }

        if (calTo.SelectedDate < calFrom.SelectedDate)
        {
            lblMessage.Text = "To Date cannot be earlier than From Date.";
            lblMessage.ForeColor = System.Drawing.Color.Red;
            pnlResult.Visible = false;
            return;
        }

        // 4. SESSION DEMONSTRATION: Store leave details in Session
        Session["Leave_StudentName"] = txtStudentName.Text.Trim();
        Session["Leave_Type"] = ddlLeaveType.SelectedValue;
        Session["Leave_FromDate"] = calFrom.SelectedDate.ToShortDateString();
        Session["Leave_ToDate"] = calTo.SelectedDate.ToShortDateString();
        Session["Leave_Reason"] = txtReason.Text.Trim();

        // 5. SESSION RETRIEVAL: Read from Session and display on page
        lblDispName.Text = Session["Leave_StudentName"].ToString();
        lblDispType.Text = Session["Leave_Type"].ToString();
        lblDispFrom.Text = Session["Leave_FromDate"].ToString();
        lblDispTo.Text = Session["Leave_ToDate"].ToString();
        lblDispReason.Text = Session["Leave_Reason"].ToString();

        pnlResult.Visible = true;
        lblMessage.Text = "Leave applied successfully!";
        lblMessage.ForeColor = System.Drawing.Color.Green;
    }

    // 6. SESSION CLEAR: Logout
    protected void btnLogout_Click(object sender, EventArgs e)
    {
        Session.Clear();
        Session.Abandon();
        Response.Redirect("Login.aspx");
    }
}
