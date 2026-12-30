"""Generate a single-site CloudFormation template with a fixed SSM command."""

import argparse
import json
from pathlib import Path

SITES = {"barhaim": "1518479848", "lior": "1518480004"}


def template(tenant):
    repo = f"{tenant}.harav.fans"
    subject = f"repo:doradsoft@5598420/{repo}@{SITES[tenant]}:ref:refs/heads/main"
    source = Path(__file__).with_name("install.py").read_text(encoding="utf-8")
    program = (
        "#!/bin/bash\nset -euo pipefail\n"
        f"exec runuser -u ec2-user -- /usr/bin/python3 -I - {tenant} "
        "'{{ Release }}' '{{ Commit }}' '{{ Sha256 }}' <<'PY'\n" + source + "\nPY\n"
    )
    document = {
        "Type": "AWS::SSM::Document",
        "Properties": {
            "Name": f"harav-{tenant}-publish",
            "DocumentType": "Command",
            "TargetType": "/AWS::EC2::Instance",
            "UpdateMethod": "NewVersion",
            "Content": {
                "schemaVersion": "2.2",
                "description": f"Publish the tested main build of doradsoft/{repo}",
                "parameters": {
                    "Release": {
                        "type": "String",
                        "allowedPattern": "^web-[0-9]{1,18}[.][0-9]{1,6}$",
                    },
                    "Commit": {"type": "String", "allowedPattern": "^[0-9a-f]{40}$"},
                    "Sha256": {"type": "String", "allowedPattern": "^[0-9a-f]{64}$"},
                },
                "mainSteps": [
                    {
                        "name": "publish",
                        "action": "aws:runShellScript",
                        "inputs": {"timeoutSeconds": "360", "runCommand": [program]},
                    }
                ],
            },
        },
    }
    role = {
        "Type": "AWS::IAM::Role",
        "Properties": {
            "RoleName": f"Harav-{tenant}-publish",
            "Description": f"Deploy only {repo} from its GitHub main branch",
            "AssumeRolePolicyDocument": {
                "Version": "2012-10-17",
                "Statement": [
                    {
                        "Effect": "Allow",
                        "Action": "sts:AssumeRoleWithWebIdentity",
                        "Principal": {
                            "Federated": {
                                "Fn::Sub": "arn:${AWS::Partition}:iam::${AWS::AccountId}:oidc-provider/token.actions.githubusercontent.com"
                            }
                        },
                        "Condition": {
                            "StringEquals": {
                                "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
                                "token.actions.githubusercontent.com:sub": subject,
                            }
                        },
                    }
                ],
            },
            "Policies": [
                {
                    "PolicyName": "PublishStaticSite",
                    "PolicyDocument": {
                        "Version": "2012-10-17",
                        "Statement": [
                            {
                                "Effect": "Allow",
                                "Action": "ssm:SendCommand",
                                "Resource": [
                                    {
                                        "Fn::Sub": "arn:${AWS::Partition}:ssm:${AWS::Region}:${AWS::AccountId}:document/${Publish}"
                                    },
                                    {
                                        "Fn::Sub": "arn:${AWS::Partition}:ec2:${AWS::Region}:${AWS::AccountId}:instance/${InstanceId}"
                                    },
                                ],
                            }
                        ],
                    },
                }
            ],
        },
    }
    return {
        "AWSTemplateFormatVersion": "2010-09-09",
        "Description": f"Publish {repo} to the existing nginx host",
        "Parameters": {"InstanceId": {"Type": "AWS::EC2::Instance::Id"}},
        "Resources": {"Publish": document, "Role": role},
        "Outputs": {"RoleArn": {"Value": {"Fn::GetAtt": ["Role", "Arn"]}}},
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tenant", choices=SITES)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    args.output.write_text(
        json.dumps(template(args.tenant), indent=2), encoding="utf-8"
    )
