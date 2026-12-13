using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace WebApplication1
{
    public partial class _Default : Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            UnobtrusiveValidationMode = UnobtrusiveValidationMode.None;
        }

        protected void cvTerms_ServerValidate(object source, ServerValidateEventArgs args)
        {
            args.IsValid = chkTerms.Checked;
        }

        protected void btnRegister_Click(object sender, EventArgs e)
        {
            if (Page.IsValid)
            {
                lblResName.Text = Server.HtmlEncode(txtName.Text.Trim());
                lblResEmail.Text = Server.HtmlEncode(txtEmail.Text.Trim());
                lblResMobile.Text = Server.HtmlEncode(txtMobile.Text.Trim());
                lblResDOB.Text = Server.HtmlEncode(txtDOB.Text.Trim());
                lblResGender.Text = rblGender.SelectedItem != null ? Server.HtmlEncode(rblGender.SelectedItem.Text) : "";
                lblResEvent.Text = ddlEvent.SelectedItem != null ? Server.HtmlEncode(ddlEvent.SelectedItem.Text) : "";
                lblResParticipation.Text = rblParticipation.SelectedItem != null ? Server.HtmlEncode(rblParticipation.SelectedItem.Text) : "";
                
                List<string> selectedInterests = new List<string>();
                foreach (ListItem item in cblInterests.Items)
                {
                    if (item.Selected)
                    {
                        selectedInterests.Add(item.Text);
                    }
                }
                lblResInterests.Text = selectedInterests.Count > 0 ? string.Join(", ", selectedInterests) : "None selected";
                
                lblResParticipants.Text = ddlParticipants.SelectedValue;
                lblResAddress.Text = Server.HtmlEncode(txtAddress.Text.Trim()).Replace("\n", "<br />");
                
                pnlResult.Visible = true;
            }
            else
            {
                pnlResult.Visible = false;
            }
        }

        protected void btnReset_Click(object sender, EventArgs e)
        {
            txtName.Text = string.Empty;
            txtEmail.Text = string.Empty;
            txtMobile.Text = string.Empty;
            txtDOB.Text = string.Empty;
            txtAddress.Text = string.Empty;

            rblGender.ClearSelection();
            rblParticipation.ClearSelection();
            ddlEvent.SelectedIndex = 0;
            ddlParticipants.SelectedIndex = 0;

            foreach (ListItem item in cblInterests.Items)
            {
                item.Selected = false;
            }

            chkTerms.Checked = false;
            pnlResult.Visible = false;
        }
    }
}