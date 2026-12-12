---
id: cloud-and-iac
title: Cloud and infrastructure as code
lang: en
minutes: 25
tags: [cloud, aws, terraform, devops]
prereqs: [linux-shell]
---

## Learn

A cloud (AWS, Azure, Google Cloud) rents you servers, storage, databases and networks by the hour. You click nothing in production: you describe what you want in code, and a tool creates it. That is **infrastructure as code**, and Terraform is the most used tool for it.

### The core cloud pieces

| Piece | AWS name | What it is |
| --- | --- | --- |
| Virtual machine | EC2 | A Linux server you rent |
| Object storage | S3 | Files (backups, images) reached by URL |
| Managed database | RDS | Postgres or MySQL that the cloud backs up and patches |
| Private network | VPC | Your own network with subnets and firewall rules |
| Permissions | IAM | Who or what may do which action |
| Region | eu-west-3 (Paris) | A group of data centres in one place |

Azure and Google Cloud have the same pieces with other names.

### Least privilege

Give every user and every service only the permissions it needs. The backup script may write to one bucket, nothing else. A leaked key with full admin rights can delete your whole company. A leaked key that can only write backups cannot.

### Terraform: describe, plan, apply

```hcl
provider "aws" {
  region = "eu-west-3"
}

resource "aws_s3_bucket" "backups" {
  bucket = "shop-backups-example-2026"
}

resource "aws_instance" "app" {
  ami           = "ami-0abc1234"       # the server image to start from
  instance_type = "t3.micro"
  tags = { Name = "shop-app" }
}
```

```bash
terraform init      # download the provider
terraform plan      # show what would change, change nothing
terraform apply     # make the changes, after you confirm
terraform destroy   # remove everything in this config
```

Terraform keeps a **state** file that records what it created. Store it remotely (for example in an S3 bucket with locking) so a team shares one truth, and never edit it by hand.

```mermaid
flowchart LR
  C[Edit .tf files in a branch] --> P[terraform plan in CI]
  P --> R{Review the plan}
  R -- looks right --> M[Merge]
  M --> A[terraform apply]
  A --> S[(Remote state updated)]
  R -- destroys something --> C
```

<p class="caption">Nobody changes production by hand. Every change is a reviewed plan, then an apply.</p>

### Worked example: a safe change

1. You change `instance_type` from `t3.micro` to `t3.small` in a branch.
2. CI runs `terraform plan` and posts the result on the pull request: "1 to change".
3. A teammate reads the plan. If it said "1 to destroy, 1 to create" on the database, they would stop it.
4. After merging, the pipeline runs `terraform apply`.

### Do not lose money

Cloud bills come from things you forgot. Set a budget alert on day one, use the free tier, and run `terraform destroy` on practice setups when you finish.

<details><summary>Check yourself: you renamed a resource in your Terraform code, and the plan says it will destroy and recreate your database. What do you do?</summary>

Stop and do not apply, because destroying the database loses its data. To Terraform a new name looks like a new resource, so add a `moved` block that maps the old name to the new one, then plan again.

</details>

### Common mistakes

- Clicking changes in the web console, so the code and reality drift apart.
- Committing access keys. Use the cloud's login tools or CI secrets.
- Making a storage bucket public by accident.

In one sentence: rent cloud pieces, give each one the smallest permissions, and create them from reviewed Terraform code, never by hand.

## Key points

- Core cloud pieces: VMs, object storage, managed databases, networks, IAM
- Least privilege: each user or service gets only what it needs
- Terraform: init, plan, apply, destroy
- Always read the plan before apply
- Keep Terraform state remote and locked
- Set a budget alert from the start

## Explain it back

Explain why a team reviews `terraform plan` output before running apply.

## Cards

Q: What does terraform plan do?
A: Shows what would change without changing anything.

Q: What is the Terraform state file?
A: Terraform's record of the resources it created, used to work out what to change.

Q: What is least privilege?
A: Giving each user or service only the permissions it needs.

Q: AWS S3 is what kind of service?
A: Object storage for files.

Q: Why not change production in the web console?
A: The code no longer matches reality, and nobody reviewed the change.

## Quiz

### The plan says "1 to destroy, 1 to create" for your database. What do you do?
- [ ] Apply quickly before anyone notices
- [x] Stop and find out why, because data could be lost
- [ ] Delete the state file

### Where should a team keep Terraform state?
- [ ] In each person's laptop
- [x] In remote storage with locking
- [ ] In a public Git repository

## Practice

1. Write the Terraform for a private S3 bucket for backups, then run plan and read the output.
   <details><summary>Solution</summary>An `aws_s3_bucket` resource plus an `aws_s3_bucket_public_access_block` with all four block options set to true. The plan should show "2 to add". Destroy it when done.</details>
