using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace backEndLayer.Migrations
{
    /// <inheritdoc />
    public partial class BilingualGeneralInfo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Title",
                table: "GeneralInfos",
                newName: "EnTitle");

            migrationBuilder.RenameColumn(
                name: "ShortDescription",
                table: "GeneralInfos",
                newName: "EnShortDescription");

            migrationBuilder.RenameColumn(
                name: "Location",
                table: "GeneralInfos",
                newName: "EnLocation");

            migrationBuilder.RenameColumn(
                name: "FullName",
                table: "GeneralInfos",
                newName: "EnFullName");

            migrationBuilder.AddColumn<string>(
                name: "ArFullName",
                table: "GeneralInfos",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ArLocation",
                table: "GeneralInfos",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ArShortDescription",
                table: "GeneralInfos",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ArTitle",
                table: "GeneralInfos",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ArFullName",
                table: "GeneralInfos");

            migrationBuilder.DropColumn(
                name: "ArLocation",
                table: "GeneralInfos");

            migrationBuilder.DropColumn(
                name: "ArShortDescription",
                table: "GeneralInfos");

            migrationBuilder.DropColumn(
                name: "ArTitle",
                table: "GeneralInfos");

            migrationBuilder.RenameColumn(
                name: "EnTitle",
                table: "GeneralInfos",
                newName: "Title");

            migrationBuilder.RenameColumn(
                name: "EnShortDescription",
                table: "GeneralInfos",
                newName: "ShortDescription");

            migrationBuilder.RenameColumn(
                name: "EnLocation",
                table: "GeneralInfos",
                newName: "Location");

            migrationBuilder.RenameColumn(
                name: "EnFullName",
                table: "GeneralInfos",
                newName: "FullName");
        }
    }
}
